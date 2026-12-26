struct Countdown {
    left: u32,
}

impl Iterator for Countdown {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        if self.left == 0 {
            None
        } else {
            self.left -= 1;
            Some(self.left + 1)
        }
    }
}

fn main() {
    let numbers: Vec<u32> = Countdown { left: 3 }.collect();
    println!("{:?}", numbers);
}
