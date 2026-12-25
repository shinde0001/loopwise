fn main() {
    let mut total = 0;
    let crossing = 1;
    while crossing <= 4 {
        total += crossing * 30;
    }
    println!("{}", total);
}
