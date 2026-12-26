struct Gate(&'static str);

impl Drop for Gate {
    fn drop(&mut self) {
        println!("{} closed", self.0);
    }
}

fn main() {
    let gate = Gate("Ash Bay");
    drop(gate);
    println!("{}", gate.0);
}
