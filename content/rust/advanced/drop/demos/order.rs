struct Gate(&'static str);

impl Drop for Gate {
    fn drop(&mut self) {
        println!("{} closed", self.0);
    }
}

struct Harbour {
    first: Gate,
    second: Gate,
}

impl Drop for Harbour {
    fn drop(&mut self) {
        println!("harbour closed with {} and {}", self.first.0, self.second.0);
    }
}

fn main() {
    let _a = Gate("a");
    let _b = Gate("b");
    let _harbour = Harbour { first: Gate("first"), second: Gate("second") };
    println!("end of main");
}
