import { v4 as uuidv4 } from 'uuid'
import { Events } from './Events.js'
import { Game } from './Game.js'

export class Server
{
    constructor()
    {
        this.game = Game.getInstance()

        // Unique session ID
        this.uuid = localStorage.getItem('satyasomUuid')
        if(!this.uuid)
        {
            this.uuid = uuidv4()
            localStorage.setItem('satyasomUuid', this.uuid)
        }

        this.connected = false
        this.initData = null
        this.events = new Events()
        document.documentElement.classList.add('is-server-offline')
    }

    start()
    {
        this.url = import.meta.env.VITE_SERVER_URL || 'https://satyajitbeura.vercel.app/api/state'
        this.connect()
        setInterval(() =>
        {
            this.connect()
        }, 5000)
    }

    async connect()
    {
        try
        {
            const response = await fetch(this.url)
            if(!response.ok)
                throw new Error('Server unavailable')
            const data = await response.json()
            if(!this.connected)
            {
                this.connected = true
                document.documentElement.classList.remove('is-server-offline')
                document.documentElement.classList.add('is-server-online')
                this.events.trigger('connected')
            }
            this.onReceive(data)
        }
        catch(error)
        {
            if(this.connected)
            {
                this.connected = false
                document.documentElement.classList.add('is-server-offline')
                document.documentElement.classList.remove('is-server-online')
                this.events.trigger('disconnected')
            }
        }
    }

    onReceive(data)
    {
    
    
        if(this.initData === null)
            this.initData = data

        this.events.trigger('message', [ data ])
    }

    async send(message)
    {
        if(!this.connected)
            return false
        try
        {
            const response = await fetch(this.url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ uuid: this.uuid, ...message })
            })
            if(response.ok)
                this.onReceive(await response.json())
        }
        catch(error) {}
    }
}
