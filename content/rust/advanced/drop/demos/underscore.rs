struct Gate(&'static str);

impl Drop for Gate {
    fn drop(&mut self) {
        println!("{} closed", self.0);
    }
}

fn main() {
    let _ = Gate("one");
    println!("after one");
    let _two = Gate("two");
    println!("after two");
    Gate("three");
    println!("after three");
}
