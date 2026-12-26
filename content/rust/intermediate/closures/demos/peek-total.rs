fn main() {
    let mut total = 0;
    let mut add = |fare: u32| total += fare;
    add(450);
    println!("So far: {}", total);
    add(250);
}
