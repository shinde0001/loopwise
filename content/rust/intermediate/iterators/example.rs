fn main() {
    let board = vec!["Departures", "08:15 Ash Bay", "09:40 Old Mill"];
    let mut lines = board.iter();
    match lines.next() {
        Some(title) => println!("== {} ==", title),
        None => println!("The board is empty"),
    }
    for line in lines {
        println!("{}", line);
    }
    println!("Lines on the board: {}", board.len());
}
