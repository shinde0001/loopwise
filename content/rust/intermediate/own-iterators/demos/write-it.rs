struct Countdown {
    left: u32,
}

impl Iterator for Countdown {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        if self.left == 0 {
            return None;
        }
        self.left -= 1;
        Some(self.left + 1)
    }
}

fn main() {
    let countdown = Countdown { left: 3 };
    for n in countdown {
        println!("Boarding closes in {}", n);
    }
}
