use std::io;

struct Ferry {
    seats: u32,
    on_board: u32,
}

impl Ferry {
    fn free(&self) -> u32 {
        self.seats - self.on_board
    }
}

fn main() {
    let mut swan = Ferry { seats: 40, on_board: 0 };
    loop {
        let line = read_line();
        let parts: Vec<&str> = line.split(' ').collect();
        if parts[0] == "end" {
            break;
        }
        let people: u32 = parts[1].parse().unwrap();
        swan.on_board += people;
        println!("{} free", swan.free());
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
