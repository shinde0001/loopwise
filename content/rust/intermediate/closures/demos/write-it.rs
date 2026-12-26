fn main() {
    let fare = 450;
    let discount = 50;
    let price = |people: u32| people * fare - discount;
    println!("{}", price(1));
    println!("{}", price(4));
}
