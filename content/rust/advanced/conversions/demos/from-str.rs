use std::str::FromStr;

#[derive(Debug)]
struct Time {
    hour: u32,
    minute: u32,
}

impl FromStr for Time {
    type Err = String;

    fn from_str(text: &str) -> Result<Time, String> {
        let (h, m) = text.split_once(':').ok_or("no colon")?;
        let hour: u32 = h.parse().map_err(|_| String::from("bad hour"))?;
        let minute: u32 = m.parse().map_err(|_| String::from("bad minute"))?;
        Ok(Time { hour, minute })
    }
}

fn show(text: &str) {
    match text.parse::<Time>() {
        Ok(t) => println!("{} h {} min", t.hour, t.minute),
        Err(e) => println!("error: {}", e),
    }
}

fn main() {
    show("07:45");
    show("0745");
    show("7:x");
    let again: Result<Time, _> = Time::from_str("12:00");
    println!("{}", again.is_ok());
}
