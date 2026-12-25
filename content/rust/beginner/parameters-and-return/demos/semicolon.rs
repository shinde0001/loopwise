fn main() {
    println!("{}", fare(2, 450));
}

fn fare(people: u32, price: u32) -> u32 {
    people * price;
}
