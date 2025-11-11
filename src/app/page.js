import Image from "next/image";

class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(`${this.name} makes a noise.`);
  }

  poop() {
    console.log(`${this.name} poops.`);
  }
}

class Dog extends Animal {
  speak() {
    console.log(`${this.name} barks.`);
  }
}

class Bird extends Animal {
  speak() {
    console.log(`${this.name} chirps.`);
  }

  fly() {
    console.log(`${this.name} flies.`);
  }
}

class FlyingAnimal extends Animal {
  fly() {
    console.log(`${this.name} flies.`);
  }
}

class Pig extends FlyingAnimal {
  speak() {
    console.log(`${this.name} oinks.`);
  }
}

class Spell {
  constructor(spellName, spellSchool) {
    this.spellName = spellName;
    this.spellSchool = spellSchool;
  }
  cast() {
    console.log(`with the muttering of arcane words ${this.spellName} is cast`);
  }
}

class ElementalSpell extends Spell {}

export default function Home() {
  const animal = new Animal("Dog");
  animal.speak(); // Dog makes a noise.
  animal.poop(); // Dog poops.

  const dog = new Dog("Rex");
  dog.speak(); // Rex barks.
  dog.poop(); // Rex poops.

  const bird = new Bird("Sparrow");
  bird.speak(); // Sparrow chirps.
  bird.poop(); // Sparrow poops. (inherited from Animal)
  bird.fly(); // Sparrow flies.

  const pig = new Pig("Porky");
  pig.speak(); // Porky oinks.
  pig.poop(); // Porky poops. (inherited from Animal)
  pig.fly(); // Porky flies. (inherted from FlyingAnimal)

  const detectMagic = new Spell("detect magic", "arcana");
  detectMagic.cast(); // detect some magic

  return <div></div>;
}
