const root = ReactDOM.createRoot(document.getElementById('root'))
class App extends React.Component {
    constructor() {
        console.log("构造函数");

        super();
        this.state = {
            pokemons: [],
            egg: "蛋蛋老师",
        };
    }

    componentDidMount() {
        console.log("组件已挂载");

        fetch("https://pokeapi.co/api/v2/pokemon")
            .then(res => res.json())
            .then(json => {
                this.setState(
                    () => {
                        return { pokemons: json.results };
                    },
                    () => {
                        console.log( this.state );
                    }
                );
            });
    }        
    
    render() {
        console.log("渲染");

        return (
            <div>
                <h1>宝可梦</h1>
                <input type="search" />
                <ul>
                    {
                        this.state.pokemons.map( pokemon => ( <li key={ pokemon.url }>{ pokemon.name }</li>))
                    }
                </ul>
            </div>
        );
    }
}
root.render(<App />);