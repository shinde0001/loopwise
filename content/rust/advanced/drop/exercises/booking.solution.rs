use std::io;

struct Booking {
    id: u32,
    tickets: u32,
    saved: bool,
}

impl Booking {
    fn save(&mut self) {
        self.saved = true;
        println!("booking {} saved: {} tickets", self.id, self.tickets);
    }
}

impl Drop for Booking {
    fn drop(&mut self) {
        if !self.saved {
            println!("booking {} cancelled", self.id);
        }
    }
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    for _ in 0..n {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        let mut booking = Booking { id: parts[0].parse().unwrap(), tickets: parts[1].parse().unwrap(), saved: false };
        if parts[2] == "save" {
            booking.save();
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
