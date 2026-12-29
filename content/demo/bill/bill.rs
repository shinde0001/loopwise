fn main() {
    let prices = [120, 45, 80];
    let mut total = 0;

    for price in prices {
        total = total + price;
    }

    if total > 200 {
        total = total - 20;
    }

    println!("Please pay {}", total);
}
