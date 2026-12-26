trait Notice {
    fn text(&self) -> String;
}

struct Delay {
    minutes: u32,
}

struct Closed {
    port: String,
}

impl Notice for Delay {
    fn text(&self) -> String {
        format!("{} minutes late", self.minutes)
    }
}

impl Notice for Closed {
    fn text(&self) -> String {
        format!("{} is closed", self.port)
    }
}

fn show_generic<N: Notice>(notice: &N) -> String {
    format!("[{}]", notice.text())
}

fn show_impl(notice: &impl Notice) -> String {
    format!("({})", notice.text())
}

fn show_dyn(notice: &dyn Notice) -> String {
    format!("<{}>", notice.text())
}

fn make(closed: bool) -> Box<dyn Notice> {
    if closed {
        Box::new(Closed { port: String::from("Ash Bay") })
    } else {
        Box::new(Delay { minutes: 15 })
    }
}

fn latest() -> impl Notice {
    Delay { minutes: 5 }
}

fn main() {
    let delay = Delay { minutes: 15 };
    let closed = Closed { port: String::from("Old Mill") };
    println!("{} {}", show_generic(&delay), show_generic(&closed));
    println!("{} {}", show_impl(&delay), show_impl(&closed));
    println!("{} {}", show_dyn(&delay), show_dyn(&closed));
    let board = vec![make(true), make(false)];
    for notice in &board {
        println!("{}", notice.text());
    }
    println!("{}", latest().text());
}
