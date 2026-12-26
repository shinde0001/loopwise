use std::io;

struct Ferry {
    seats: u32,
    on_board: u32,
}

impl Ferry {
    fn board(&mut self, people: u32) -> Result<u32, String> {
        if people > self.seats - self.on_board {
            return Err(format!("only {} free", self.seats - self.on_board));
        }
        self.on_board += people;
        assert!(self.on_board <= self.seats, "more people on board than seats");
        Ok(self.seats - self.on_board)
    }
}

fn main() {
    let mut gull = Ferry { seats: 40, on_board: 0 };
    loop {
        let text = read_line();
        if text == "end" {
            break;
        }
        let people: u32 = text.parse().expect("the test gives only whole numbers");
        match gull.board(people) {
            Ok(free) => println!("{} free", free),
            Err(why) => println!("Refused: {}", why),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
