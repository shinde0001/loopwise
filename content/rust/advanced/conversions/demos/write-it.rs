struct Percent(u8);

impl TryFrom<u32> for Percent {
    type Error = String;

    fn try_from(n: u32) -> Result<Percent, String> {
        if n <= 100 {
            Ok(Percent(n as u8))
        } else {
            Err(format!("{} is more than 100", n))
        }
    }
}

fn show(n: u32) {
    match Percent::try_from(n) {
        Ok(p) => println!("{} percent", p.0),
        Err(e) => println!("error: {}", e),
    }
}

fn main() {
    show(40);
    show(140);
    let full: Result<Percent, _> = 100u32.try_into();
    println!("{}", full.is_ok());
}
