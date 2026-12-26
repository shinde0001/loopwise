use std::ops::Mul;

#[derive(Debug, Clone, Copy)]
struct Cents(u32);

impl Mul<u32> for Cents {
    type Output = Cents;

    fn mul(self, times: u32) -> Cents {
        Cents(self.0 * times)
    }
}

fn main() {
    let ticket = Cents(450);
    println!("{:?}", ticket * 3);
    println!("{:?}", 3 * ticket);
}
