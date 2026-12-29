use std::cmp::min;
use std::io::{self, BufRead, BufReader, Read};

const PORTS: [&str; 5] = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];

struct BookingLog {
    next: u64,
    total: u64,
    state: u64,
    pending: Vec<u8>,
    sent: usize,
}

impl BookingLog {
    fn new(total: u64) -> BookingLog {
        BookingLog { next: 0, total, state: 1, pending: Vec::new(), sent: 0 }
    }

    fn make_line(&mut self) -> String {
        self.state = (self.state * 1103515245 + 12345) % 2147483648;
        let port = PORTS[(self.state >> 16) as usize % 5];
        let tickets = 1 + (self.state >> 8) % 6;
        let day = self.next / 30 + 1;
        format!("{},{},{}\n", day, port, tickets)
    }
}

impl Read for BookingLog {
    fn read(&mut self, buf: &mut [u8]) -> io::Result<usize> {
        if self.sent == self.pending.len() {
            if self.next == self.total {
                return Ok(0);
            }
            self.pending = self.make_line().into_bytes();
            self.sent = 0;
            self.next += 1;
        }
        let n = min(buf.len(), self.pending.len() - self.sent);
        buf[..n].copy_from_slice(&self.pending[self.sent..self.sent + n]);
        self.sent += n;
        Ok(n)
    }
}

fn main() -> io::Result<()> {
    let mut reader = BufReader::new(BookingLog::new(109_500));
    let mut line = String::new();
    let (mut lines, mut bytes, mut tickets, mut longest) = (0, 0, 0, 0);
    loop {
        line.clear();
        let n = reader.read_line(&mut line)?;
        if n == 0 {
            break;
        }
        lines += 1;
        bytes += n;
        longest = longest.max(n);
        let last = line.trim().split(',').nth(2).expect("a third part");
        tickets += last.parse::<u64>().expect("a number");
    }
    println!("lines: {}", lines);
    println!("tickets: {}", tickets);
    println!("bytes read in all: {}", bytes);
    println!("most bytes held for one line: {}", longest);
    Ok(())
}
