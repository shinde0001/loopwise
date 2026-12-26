struct Gate(&'static str);

impl Drop for Gate {
    fn drop(&mut self) {
        println!("{} closed", self.0);
    }
}

fn inspect(gate: Gate) {
    println!("inspecting {}", gate.0);
}

fn main() {
    let ash = Gate("Ash Bay");
    let mill = Gate("Old Mill");
    inspect(ash);
    println!("back in main");
    let _keep = mill;
    println!("end of main");
}
