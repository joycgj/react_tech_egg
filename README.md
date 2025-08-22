# React入门应该是这样的！！！ 

https://www.bilibili.com/video/BV1be411w7iF/?share_source=copy_web&vd_source=59203eaa2a5b43acef991f52c90c9743


# this.state.pokemons.map( pokemon => ( <li key={pokemon}>{pokemon}</li>)) 不用箭头函数，用传统函数怎么写

好问题 👍
我们把箭头函数写法改成传统函数（function）就行。

你原来的写法是：

```jsx
this.state.pokemons.map(pokemon => (
  <li key={pokemon}>{pokemon}</li>
))
```

---

### 1. 改成传统函数写法（function）：

```jsx
this.state.pokemons.map(function(pokemon) {
  return <li key={pokemon}>{pokemon}</li>;
})
```

---

### 2. 区别解释

* **箭头函数写法**：

  ```js
  pokemon => ( <li key={pokemon}>{pokemon}</li> )
  ```

  * 省略了 `function` 和 `return`（因为用小括号 `()` 包裹返回值）。

* **传统函数写法**：

  ```js
  function(pokemon) {
    return <li key={pokemon}>{pokemon}</li>;
  }
  ```

  * 必须写 `return`，否则不会返回 `<li>`。

---

### 3. 补充：如果需要 `index`，也可以这样写

```jsx
this.state.pokemons.map(function(pokemon, index) {
  return <li key={index}>{pokemon}</li>;
})
```

这里 `index` 就是当前元素在数组里的下标。

---

✅ 所以，**箭头函数是简化写法**，传统函数写法完全等价，只是写得更啰嗦。

要不要我帮你再对比一下 **箭头函数和普通函数在 React 里的 this 绑定区别**？

# React 生命周期

构造 -> 渲染 -> 组件挂载 -> 再次渲染

react.development.js:199 Warning: Each child in a list should have a unique "key" prop.
报错的原因是因为初始数组是由字符串组成的：["皮卡丘","杰尼龟","小火龙"]，而不是由对象组成的，根本就获取不到对应的值，根本就没有pokemon.url属性值。只需要在开始的时候把数组设置为空。

在html中调用类方法的时候，要加上this