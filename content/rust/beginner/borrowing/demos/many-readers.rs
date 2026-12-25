fn main() {
    let ferry = String::from("Swan");
    let board = &ferry;
    let ticket = &ferry;
    let screen = &ferry;
    println!("{} / {} / {}", board, ticket, screen);
    println!("Owner: {}", ferry);
}
