#[derive(Debug)]
struct Cents(u32);

impl From<u32> for Cents {
    fn from(n: u32) -> Cents {
        Cents(n)
    }
}

fn main() {
    let small: u8 = 45;
    let fare: Cents = small.into();
    println!("{:?}", fare);
}
