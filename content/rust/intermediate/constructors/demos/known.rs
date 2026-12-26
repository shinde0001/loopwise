fn main() {
    let mut board = String::new();
    board.push_str("Swan");
    let port = String::from("Ash Bay");
    let mut fares: Vec<u32> = Vec::new();
    fares.push(450);
    println!("{} {} {:?}", board, port, fares);
}
