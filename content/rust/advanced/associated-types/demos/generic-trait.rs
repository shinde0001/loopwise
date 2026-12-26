trait Convert<T> {
    fn convert(&self) -> T;
}

struct Fare(u32);

impl Convert<u32> for Fare {
    fn convert(&self) -> u32 {
        self.0
    }
}

impl Convert<String> for Fare {
    fn convert(&self) -> String {
        format!("{} cents", self.0)
    }
}

fn main() {
    let fare = Fare(450);
    let number: u32 = fare.convert();
    let text: String = fare.convert();
    println!("{} and {}", number, text);
}
