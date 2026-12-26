trait Parser {
    type Output;
    fn parse(&self, line: &str) -> Option<Self::Output>;
}

struct DelayParser;

impl Parser for DelayParser {
    type Output = u32;

    fn parse(&self, line: &str) -> Option<u32> {
        Some(String::from(line))
    }
}

fn main() {
    println!("{:?}", DelayParser.parse("delay,15"));
}
