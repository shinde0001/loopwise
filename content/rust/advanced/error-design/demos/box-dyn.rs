use std::error::Error;
use std::fmt;

#[derive(Debug)]
struct TooBig(u32);

impl fmt::Display for TooBig {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "capacity {} is too big", self.0)
    }
}

impl Error for TooBig {}

fn total(texts: &[&str]) -> Result<u32, Box<dyn Error>> {
    let mut sum = 0;
    for text in texts {
        let n: u32 = text.parse()?;
        if n > 500 {
            return Err(Box::new(TooBig(n)));
        }
        sum += n;
    }
    Ok(sum)
}

fn main() {
    for texts in [vec!["100", "20"], vec!["100", "x"], vec!["100", "900"]] {
        match total(&texts) {
            Ok(sum) => println!("total {}", sum),
            Err(error) => println!("stopped: {}", error),
        }
    }
}
