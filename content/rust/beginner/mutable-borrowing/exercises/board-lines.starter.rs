use std::io;

fn main() {
    let board = String::from("DEPARTURES\n");
    for _ in 0..3 {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        println!("Read: {}", line.trim());
    }
    print!("{}", board);
}
