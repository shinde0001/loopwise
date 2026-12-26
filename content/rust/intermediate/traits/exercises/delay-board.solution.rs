use std::io;

trait Report {
    fn summary(&self) -> String;
}

struct Delay {
    ferry: String,
    minutes: u32,
}

impl Report for Delay {
    fn summary(&self) -> String {
        if self.minutes == 0 {
            format!("{} is on time", self.ferry)
        } else {
            format!("{} is {} minutes late", self.ferry, self.minutes)
        }
    }
}

fn print_board(item: &impl Report) {
    println!("Board: {}", item.summary());
}

fn main() {
    let ferry = read_line();
    let minutes: u32 = read_line().parse().unwrap();
    let late = Delay { ferry, minutes };
    print_board(&late);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
