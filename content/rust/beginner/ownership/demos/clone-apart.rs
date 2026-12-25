fn main() {
    let board = String::from("Swan");
    let mut ticket = board.clone();
    ticket.push_str(" (child)");
    println!("Board: {}", board);
    println!("Ticket: {}", ticket);
}
