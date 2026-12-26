use std::io;

pub struct Ferry {
    pub seats: u32,
    pub on_board: u32,
}

fn main() {
    let seats: u32 = read_line().parse().unwrap();
    let mut ferry = Ferry { seats, on_board: 0 };
    let groups: u32 = read_line().parse().unwrap();
    for _ in 0..groups {
        let people: u32 = read_line().parse().unwrap();
        ferry.on_board += people;
        println!("Boarded {}, {} free", people, ferry.seats - ferry.on_board);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
