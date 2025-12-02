'use client'

import { useEffect, useRef, useState } from 'react'
import Matter from 'matter-js'
import { updateTaskStatus } from '@/app/actions'

export default function PhysicsBoard({ initialTasks }) {
  const sceneRef = useRef(null)
  const engineRef = useRef(null)
  const runnerRef = useRef(null)
  const renderRef = useRef(null)

  // We use a ref for tasks to access latest state inside Matter.js events without re-binding
  const tasksRef = useRef(initialTasks)

  // Update ref when props change
  useEffect(() => {
    tasksRef.current = initialTasks
    syncBodies()
  }, [initialTasks])

  const syncBodies = () => {
    const engine = engineRef.current
    if (!engine) return

    const world = engine.world
    const existingBodies = world.bodies.filter(b => b.plugin && b.plugin.taskId)
    const tasks = tasksRef.current

    // 1. Add new tasks
    tasks.forEach(task => {
      const existingBody = existingBodies.find(b => b.plugin.taskId === task.id)

      if (!existingBody) {
        const isUrgent = task.isUrgent
        const body = Matter.Bodies.rectangle(
          Math.random() * (window.innerWidth - 200) + 100,
          -100, // Start above screen
          200,
          100,
          {
            chamfer: { radius: 5 },
            restitution: isUrgent ? 0.2 : 0.8,
            density: isUrgent ? 0.005 : 0.001,
            frictionAir: 0.01,
            render: {
              fillStyle: isUrgent ? '#000' : '#fff',
              strokeStyle: '#000',
              lineWidth: 3
            },
            plugin: {
              taskId: task.id,
              text: task.text,
              status: task.status,
              textColor: isUrgent ? '#fff' : '#000',
              isUrgent: isUrgent
            }
          }
        )
        Matter.Composite.add(world, body)
      } else {
        // Update status
        existingBody.plugin.status = task.status

        // If task became active and is off-screen (floated away), reset it
        if (task.status === 'active' && existingBody.position.y < -200) {
          Matter.Body.setPosition(existingBody, {
            x: Math.random() * (window.innerWidth - 200) + 100,
            y: -100
          })
          Matter.Body.setVelocity(existingBody, { x: 0, y: 0 })
        }
      }
    })

    // 2. Remove deleted tasks
    existingBodies.forEach(body => {
      if (!tasks.find(t => t.id === body.plugin.taskId)) {
        Matter.Composite.remove(world, body)
      }
    })
  }

  useEffect(() => {
    // Setup Matter.js
    const Engine = Matter.Engine,
      Render = Matter.Render,
      Runner = Matter.Runner,
      Bodies = Matter.Bodies,
      Composite = Matter.Composite,
      Mouse = Matter.Mouse,
      MouseConstraint = Matter.MouseConstraint,
      Events = Matter.Events

    const engine = Engine.create()
    engineRef.current = engine

    const render = Render.create({
      element: sceneRef.current,
      engine: engine,
      options: {
        width: window.innerWidth,
        height: window.innerHeight,
        wireframes: false,
        background: 'transparent',
        pixelRatio: window.devicePixelRatio
      }
    })
    renderRef.current = render

    // Walls
    const createWalls = () => {
      const wallOptions = { isStatic: true, render: { fillStyle: 'transparent' } } // Invisible walls, let background show
      // Or black walls? "Container: A 2D physics world with walls and a floor."
      // Let's make them visible borders
      const visibleWallOptions = { isStatic: true, render: { fillStyle: '#000' } }

      const ground = Bodies.rectangle(window.innerWidth / 2, window.innerHeight + 30, window.innerWidth, 60, visibleWallOptions)
      const leftWall = Bodies.rectangle(-30, window.innerHeight / 2, 60, window.innerHeight, visibleWallOptions)
      const rightWall = Bodies.rectangle(window.innerWidth + 30, window.innerHeight / 2, 60, window.innerHeight, visibleWallOptions)

      return [ground, leftWall, rightWall]
    }

    let walls = createWalls()
    Composite.add(engine.world, walls)

    // Mouse
    const mouse = Mouse.create(render.canvas)
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    })
    Composite.add(engine.world, mouseConstraint)
    render.mouse = mouse

    // Render Text Loop
    Events.on(render, 'afterRender', function () {
      const context = render.context
      context.font = "bold 16px 'Comic Sans MS', 'Chalkboard SE', sans-serif"
      context.textAlign = "center"
      context.textBaseline = "middle"

      engine.world.bodies.forEach(body => {
        if (body.plugin && body.plugin.text) {
          const { x, y } = body.position
          const angle = body.angle

          context.save()
          context.translate(x, y)
          context.rotate(angle)
          context.fillStyle = body.plugin.textColor || '#000'

          // Simple text wrapping
          const words = body.plugin.text.split(' ')
          let line = ''
          let lineCount = 0
          const lineHeight = 20
          const maxWidth = 180

          // Very basic wrap logic for center alignment
          // For simplicity, just render the text. 
          // If it's too long, it might overflow.
          context.fillText(body.plugin.text, 0, 0, 180)

          context.restore()
        }
      })
    })

    // Gravity Logic for Done Tasks
    Events.on(engine, 'beforeUpdate', function () {
      engine.world.bodies.forEach(body => {
        if (body.plugin && body.plugin.status === 'done') {
          // Anti-gravity
          Matter.Body.applyForce(body, body.position, { x: 0, y: -0.002 * body.mass })
        }
      })
    })

    // Double Click Logic
    let lastClickTime = 0
    let lastClickedBodyId = null

    Events.on(mouseConstraint, 'mousedown', function (event) {
      const body = event.source.body
      // Check if we clicked a task body (not a wall)
      if (body && body.plugin && body.plugin.taskId) {
        const now = Date.now()
        if (now - lastClickTime < 300 && lastClickedBodyId === body.id) {
          // Double click detected
          const newStatus = body.plugin.status === 'active' ? 'done' : 'active'
          // Optimistic update
          body.plugin.status = newStatus
          updateTaskStatus(body.plugin.taskId, newStatus)
        }
        lastClickTime = now
        lastClickedBodyId = body.id
      }
    })

    const runner = Runner.create()
    runnerRef.current = runner
    Runner.run(runner, engine)
    Render.run(render)

    // Resize Handler
    const handleResize = () => {
      render.canvas.width = window.innerWidth
      render.canvas.height = window.innerHeight

      // Remove old walls and add new ones
      Composite.remove(engine.world, walls)
      walls = createWalls()
      Composite.add(engine.world, walls)

      // Update ground position? 
      // Actually createWalls creates new bodies.
    }

    window.addEventListener('resize', handleResize)

    // Initial sync
    syncBodies()

    return () => {
      window.removeEventListener('resize', handleResize)
      Render.stop(render)
      Runner.stop(runner)
      Engine.clear(engine)
      if (render.canvas) {
        render.canvas.remove()
      }
    }
  }, [])

  return <div ref={sceneRef} className="absolute inset-0 z-0 pointer-events-auto" />
}
