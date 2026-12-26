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
    let numbers = TicketNumbers { next: 1001 };
    let first: Vec<u32> = numbers.take(3).collect();
    println!("{:?}", first);
}
