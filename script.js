const priceBanana = 10
const priceOrange = 20
const priceCherry = 30

let order = {
    Banana: 0,
    Orange: 0,
    Cherry: 0
}

function create_input_submit(item, price) {
    let input = document.createElement('input')
    input.id = `input${item}`
    input.type = 'number'
    input.placeholder = `Enter Quantity ${item}`

    let submitBtn = document.createElement('button')
    submitBtn.innerHTML = `Add ${item}`
    submitBtn.addEventListener('click', function () {
        let quantity = document.getElementById(`input${item}`).value
        if (quantity && quantity > 0) {
            order[item] += parseInt(quantity)
            console.log(`${item}: ${quantity}`)
            console.log(`Price: ${price}`)
            alert(`You add ${quantity} ${item}. Total price for ${item}: ` + order[item] * price + ' Baht.')
            document.getElementById(`input${item}`).value = ''
            document.getElementById('submitAll').style.display = 'block'
        } else {
            alert(`Please enter a valid quantity.`)
        }
    })

    let inputContainer = document.getElementById('inputContainer')
    inputContainer.appendChild(input)
    inputContainer.appendChild(submitBtn)
    inputContainer.appendChild(document.createElement('br'))
}

// Event listeners for the buttons
document.getElementById('buyBanana').addEventListener('click', function () {
    if (!document.getElementById('inputBanana')) {
        create_input_submit('Banana', priceBanana)
    }
})

document.getElementById('buyOrange').addEventListener('click', function () {
    if (!document.getElementById('inputOrange')) {
        create_input_submit('Orange', priceOrange)
    }
})

document.getElementById('buyCherry').addEventListener('click', function () {
    if (!document.getElementById('inputCherry')) {
        create_input_submit('Cherry', priceCherry)
    }
})

// Calculate total price
document.getElementById('submitAll').addEventListener('click', function () {
    let totalBanana = order.Banana * priceBanana
    let totalOrange = order.Orange * priceOrange
    let totalCherry = order.Cherry * priceCherry
    let totalPrice = totalBanana + totalOrange + totalCherry

    alert(`You are Buy:
    ${order.Banana} Banana - ${totalBanana} Baht
    ${order.Orange} Orange - ${totalOrange} Baht
    ${order.Cherry} Cherry - ${totalCherry} Baht
    Total price: ${totalPrice} Baht.`)
})
