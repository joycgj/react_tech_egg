class Lists extends React.Component {
    render() {
        console.log("Lists 组件渲染");
        const { pokemonLists } = this.props;
        return (
            <ul>
                {
                    pokemonLists.map(
                        pokemon =>
                            (<li key={pokemon.url}>{pokemon.name}</li>)
                    )
                }
            </ul>
        );
    }
}