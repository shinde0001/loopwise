use std::io;

fn main() {
    let mut board = String::from("DEPARTURES\n");
    for n in 1..=3 {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        add_line(&mut board, n, line.trim());
    }
    print!("{}", board);
}

fn add_line(board: &mut String, n: u32, port: &str) {
    board.push_str(&format!("{}. {}\n", n, port));
}
