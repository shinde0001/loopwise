use std::io;

struct Ferry {
    seats: u32,
    on_board: u32,
}

impl Ferry {
    fn board(&mut self, people: u32) -> u32 {
        self.on_board += people;
        self.seats - self.on_board
    }
}

fn main() {
    let mut gull = Ferry { seats: 40, on_board: 0 };
    loop {
        let text = read_line();
        if text == "end" {
            break;
        }
        let people: u32 = text.parse().unwrap();
        println!("{} free", gull.board(people));
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
