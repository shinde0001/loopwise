use std::rc::Rc;

struct Gate(&'static str);

impl Drop for Gate {
    fn drop(&mut self) {
        println!("{} closed", self.0);
    }
}

fn main() {
    let first = Rc::new(Gate("Ash Bay"));
    let second = Rc::clone(&first);
    drop(first);
    println!("one owner is left: {}", second.0);
    drop(second);
    println!("end of main");
}
