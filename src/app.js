class App extends React.Component {
    constructor() {
        console.log("构造函数");

        super();
        this.state = {
            pokemons: [],
            searching: "",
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
                <input type="search" onChange={ event => {
                    this.setState(
                        () => {
                            return { searching: event.target.value };
                        },
                        () => {
                            console.log(this.state.searching);
                        }
                    );
                }}/>
                <ul>
                    {
                        this.state.pokemons.map( pokemon => ( <li key={ pokemon.url }>{ pokemon.name }</li>))
                    }
                </ul>
            </div>
        );
    }
}