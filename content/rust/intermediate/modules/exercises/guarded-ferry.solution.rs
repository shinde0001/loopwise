use std::io;

mod boats {
    pub struct Ferry {
        seats: u32,
        on_board: u32,
    }

    impl Ferry {
        pub fn new(seats: u32) -> Option<Ferry> {
            if seats == 0 {
                return None;
            }
            Some(Ferry { seats, on_board: 0 })
        }

        pub fn free(&self) -> u32 {
            self.seats - self.on_board
        }

        pub fn board(&mut self, people: u32) -> bool {
            if people > self.free() {
                return false;
            }
            self.on_board += people;
            true
        }
    }
}

use boats::Ferry;

fn main() {
    let seats: u32 = read_line().parse().unwrap();
    let mut ferry = match Ferry::new(seats) {
        Some(f) => f,
        None => {
            println!("No ferry with 0 seats");
            return;
        }
    };
    let groups: u32 = read_line().parse().unwrap();
    for _ in 0..groups {
        let people: u32 = read_line().parse().unwrap();
        if ferry.board(people) {
            println!("Boarded {}, {} free", people, ferry.free());
        } else {
            println!("Refused {}, {} free", people, ferry.free());
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
