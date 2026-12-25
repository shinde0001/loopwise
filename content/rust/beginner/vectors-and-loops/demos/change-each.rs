fn main() {
    let mut fares = vec![450, 250, 900];
    for fare in &mut fares {
        *fare += 50;
    }
    println!("{:?}", fares);
}
