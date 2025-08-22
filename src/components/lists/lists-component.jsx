class Lists extends React.Component {
    render() {
        console.log("Lists 组件渲染");
        console.log(this.props);
        return (
            <ul>
                {/* {
                    this.props.filteredPokemons.map(
                        pokemon =>
                            (<li key={pokemon.url}>{pokemon.name}</li>)
                    )
                } */}
            </ul>
        );
    }
}