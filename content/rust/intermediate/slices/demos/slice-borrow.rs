fn main() {
    let mut fares = vec![450, 600, 250];
    let first_two = &fares[..2];
    fares.push(900);
    println!("{:?}", first_two);
}
