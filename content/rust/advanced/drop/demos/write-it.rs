struct Session {
    port: &'static str,
    tickets: u32,
}

impl Drop for Session {
    fn drop(&mut self) {
        println!("{}: session ended after {} tickets", self.port, self.tickets);
    }
}

fn main() {
    let mut window = Session { port: "Ash Bay", tickets: 0 };
    window.tickets += 3;
    {
        let mut extra = Session { port: "Old Mill", tickets: 0 };
        extra.tickets += 1;
    }
    window.tickets += 2;
    println!("closing for the day");
}
