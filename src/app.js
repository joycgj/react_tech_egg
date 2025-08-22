class App extends React.Component {
    constructor() {
        console.log("构造函数");

        super();
        this.state = {
            pokemons: [],
            filteredPokemons: [],
        };
    }

    componentDidMount() {
        console.log("组件已挂载");

        fetch("https://pokeapi.co/api/v2/pokemon")
            .then(res => res.json())
            .then(json => {
                this.setState(
                    () => {
                        return { 
                            pokemons: json.results,
                            filteredPokemons: json.results,
                        };
                    },
                    () => {
                        // console.log( this.state );
                    }
                );
            });
    }        
    
    onChangeHandler = event => {
        const comparedPokemon = this.state.pokemons.filter( pokemon => {
            return pokemon.name.includes(event.target.value);
        });
        this.setState(
            () => {
                return { filteredPokemons: comparedPokemon };
            },
            () => {
                console.log(this.state.filteredPokemons);
            }
        );
    }

    render() {
        console.log("渲染");

        return (
            <div>
                <h1>宝可梦</h1>
                <input type="search" onChange={ this.onChangeHandler }/>
                <ul>
                    {
                        this.state.filteredPokemons.map( pokemon => ( <li key={ pokemon.url }>{ pokemon.name }</li>))
                    }
                </ul>
            </div>
        );
    }
}