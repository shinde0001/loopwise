fn main() {
    let board = vec!["Departures", "08:15 Ash Bay", "09:40 Old Mill"];
    let mut first = true;
    for line in &board {
        if first {
            println!("== {} ==", line);
            first = false;
        } else {
            println!("{}", line);
        }
    }
}
