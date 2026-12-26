#[derive(Debug)]
struct Minutes(u32);

impl From<(u32, u32)> for Minutes {
    fn from(time: (u32, u32)) -> Minutes {
        Minutes(time.0 * 60 + time.1)
    }
}

fn leave_after(delay: impl Into<Minutes>) -> Minutes {
    let Minutes(m) = delay.into();
    Minutes(m + 5)
}

fn main() {
    println!("{:?}", leave_after((1, 30)));
    println!("{:?}", leave_after(Minutes(10)));
    let a: Minutes = (0, 45).into();
    println!("{:?}", a);
}
