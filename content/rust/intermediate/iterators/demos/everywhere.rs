fn main() {
    let mut hours = 8..11;
    println!("{:?} {:?}", hours.next(), hours.next());

    let mut letters = "Wren".chars();
    println!("{:?}", letters.next());

    let mut parts = "Ash Bay,450".split(',');
    println!("{:?} {:?} {:?}", parts.next(), parts.next(), parts.next());
}
