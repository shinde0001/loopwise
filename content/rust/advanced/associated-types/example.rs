trait Parser {
    type Output;
    fn parse(&self, line: &str) -> Option<Self::Output>;
}

struct DelayParser;
struct PortParser;

impl Parser for DelayParser {
    type Output = u32;

    fn parse(&self, line: &str) -> Option<u32> {
        line.strip_prefix("delay,")?.parse().ok()
    }
}

impl Parser for PortParser {
    type Output = String;

    fn parse(&self, line: &str) -> Option<String> {
        line.strip_prefix("port,").map(String::from)
    }
}

fn first<P: Parser>(parser: &P, lines: &[&str]) -> Option<P::Output> {
    for line in lines {
        if let Some(found) = parser.parse(line) {
            return Some(found);
        }
    }
    None
}

fn main() {
    let lines = ["port,Ash Bay", "delay,15", "delay,x"];
    println!("{:?}", first(&DelayParser, &lines));
    println!("{:?}", first(&PortParser, &lines));
}
