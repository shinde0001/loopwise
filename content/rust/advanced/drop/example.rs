struct Gate {
    name: &'static str,
}

impl Drop for Gate {
    fn drop(&mut self) {
        println!("{} gate closed", self.name);
    }
}

fn main() {
    let north = Gate { name: "North Pier" };
    let ash = Gate { name: "Ash Bay" };
    println!("gates open: {} and {}", north.name, ash.name);
    {
        let _mill = Gate { name: "Old Mill" };
        println!("inside the block");
    }
    drop(north);
    println!("end of main");
}
