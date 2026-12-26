use std::io;

struct TicketNumbers {
    next: u32,
}

impl Iterator for TicketNumbers {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        let n = self.next;
        self.next += 1;
        Some(n)
    }
}

fn main() {
    let start: u32 = read_line().parse().unwrap();
    let count: usize = read_line().parse().unwrap();
    let numbers = TicketNumbers { next: start };
    for n in numbers.take(count) {
        println!("Ticket {}", n);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
