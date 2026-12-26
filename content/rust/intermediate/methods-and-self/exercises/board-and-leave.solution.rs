use std::io;

struct Ferry {
    seats: u32,
    on_board: u32,
}

impl Ferry {
    fn free(&self) -> u32 {
        self.seats - self.on_board
    }

    fn board(&mut self, people: u32) {
        if people > self.free() {
            println!("Only {} seats free, nobody boarded", self.free());
        } else {
            self.on_board += people;
            println!("Boarded {}, {} free", people, self.free());
        }
    }

    fn leave(&mut self, people: u32) {
        if people > self.on_board {
            println!("Only {} on board, nobody left", self.on_board);
        } else {
            self.on_board -= people;
            println!("Left {}, {} free", people, self.free());
        }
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
        if parts[0] == "board" {
            swan.board(people);
        } else {
            swan.leave(people);
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
