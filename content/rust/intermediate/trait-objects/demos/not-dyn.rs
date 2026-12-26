trait Report {
    fn summary(&self) -> String;
    fn copy_me(&self) -> Self;
}

struct Delay {
    minutes: u32,
}

impl Report for Delay {
    fn summary(&self) -> String {
        format!("{} minutes late", self.minutes)
    }

    fn copy_me(&self) -> Self {
        Delay { minutes: self.minutes }
    }
}

fn main() {
    let board: Vec<Box<dyn Report>> = vec![Box::new(Delay { minutes: 15 })];
    println!("{}", board[0].summary());
}
