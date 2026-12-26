trait Parser {
    type Output;
    fn parse(&self, line: &str) -> Option<Self::Output>;
}

struct DelayParser;
struct WindParser;

impl Parser for DelayParser {
    type Output = u32;

    fn parse(&self, line: &str) -> Option<u32> {
        line.strip_prefix("delay,")?.parse().ok()
    }
}

impl Parser for WindParser {
    type Output = u32;

    fn parse(&self, line: &str) -> Option<u32> {
        line.strip_prefix("wind,")?.parse().ok()
    }
}

fn total<P>(parser: &P, lines: &[&str]) -> u32
where
    P: Parser<Output = u32>,
{
    let mut sum = 0;
    for line in lines {
        if let Some(n) = parser.parse(line) {
            sum += n;
        }
    }
    sum
}

fn main() {
    let lines = ["delay,15", "wind,22", "delay,5", "wind,x"];
    println!("delays {}", total(&DelayParser, &lines));
    println!("wind {}", total(&WindParser, &lines));
}
