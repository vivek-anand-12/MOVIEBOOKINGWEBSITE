import ReactDOM from 'react-dom/client'
import List from './containers/List'
import 'bootstrap/dist/css/bootstrap.min.css'


function App() {

    return (
        <>
            <div className='container-fluid'>
                <nav className='navbar sticky-top navbar-light bg-dark'>
                    <img src='/logo/cinema.png' alt='icon' height={50}/>
                    <h1 className='navbar-brand text-light'>movieList</h1>
                </nav>
                <List />
            </div>
        </>
    )
}

const container = document.getElementById('root')
const root = ReactDOM.createRoot(container)
root.render(<App />)