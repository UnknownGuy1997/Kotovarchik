export const translations = {
  en: {
    nav: {
      inventory: 'Inventory',
      cook: 'Cook',
      favourites: 'Favourites',
      settings: 'Settings',
    },
    inventory: {
      title: 'Fridge',
      subtitle: 'What do we have?',
      empty_title: 'Empty!',
      empty_desc: 'Add some ingredients.',
      add_button: 'Add Item',
      categories: {
        all: 'All',
        fridge: 'Fridge',
        freezer: 'Freezer',
        pantry: 'Pantry',
      },
      modal: {
        title: 'Add Item',
        name: 'Name',
        qty: 'Qty',
        unit: 'Unit',
        location: 'Location',
        use_soon: 'Use Soon!',
        save: 'Save Item',
      },
    },
    cook: {
      title: 'Cook',
      subtitle: 'Let Kotovarчик help!',
      filters: {
        meal: 'Meal',
        time: 'Time',
        portions: 'Portions',
        use_soon: 'Prioritize "Use Soon"',
        yes: '(Yes!)',
      },
      options: {
        meals: {
          breakfast: 'Breakfast',
          lunch: 'Lunch',
          dinner: 'Dinner',
          snack: 'Snack',
          dessert: 'Dessert',
        },
        times: {
          quick: 'Quick',
          normal: 'Normal',
          long: 'Long',
        }
      },
      button: {
        ask: 'Ask Kotovarчик',
        loading: 'Thinking...',
      },
      suggestions: 'Suggestions',
      error: {
        title: 'Oh no!',
        generic: 'Something went wrong.',
        settings_btn: 'Go to Settings',
      }
    },
    recipe: {
      time: 'mins',
      ingredients: 'Ingredients',
      instructions: 'Instructions',
      mark_cooked: 'Mark as Cooked!',
      back: 'Back to Cook',
      not_found: 'Recipe not found. Go back and generate again!',
      difficulty: {
        easy: 'Easy',
        medium: 'Medium',
        fancy: 'Fancy',
      }
    },
    favourites: {
      title: 'Yums',
      subtitle: 'Your culinary journey.',
      tabs: {
        saved: 'Saved Recipes',
        history: 'History',
      },
      empty_saved: 'No favourites yet.',
      empty_history: "Haven't cooked anything yet?",
      cooked_on: 'Cooked on',
    },
    settings: {
      title: 'Settings',
      api_key: {
        title: 'Gemini API Key',
        desc: 'Required for AI recipe generation.',
        stored: 'Key is stored locally on your device.',
      },
      units: {
        title: 'Units',
        desc: 'Metric or Imperial',
      },
      theme: {
        title: 'App Theme',
        desc: 'Light or Dark mode',
      },
      language: {
        title: 'Language',
        desc: 'Interface & Recipes',
      },
      footer: {
        version: 'Kotovarчик v1.0',
        made_with: 'Made with warmth & code',
      }
    }
  },
  ru: {
    nav: {
      inventory: 'Запасы',
      cook: 'Готовить',
      favourites: 'Избранное',
      settings: 'Настройки',
    },
    inventory: {
      title: 'Холодильник',
      subtitle: 'Что у нас есть?',
      empty_title: 'Пусто!',
      empty_desc: 'Добавьте ингредиенты.',
      add_button: 'Добавить',
      categories: {
        all: 'Все',
        fridge: 'Холодильник',
        freezer: 'Морозилка',
        pantry: 'Шкаф',
      },
      modal: {
        title: 'Добавить продукт',
        name: 'Название',
        qty: 'Кол-во',
        unit: 'Ед.',
        location: 'Место',
        use_soon: 'Срочно!',
        save: 'Сохранить',
      },
    },
    cook: {
      title: 'Готовить',
      subtitle: 'Котоварчик поможет!',
      filters: {
        meal: 'Тип еды',
        time: 'Время',
        portions: 'Порции',
        use_soon: 'Сначала "Срочное"',
        yes: '(Да!)',
      },
      options: {
        meals: {
          breakfast: 'Завтрак',
          lunch: 'Обед',
          dinner: 'Ужин',
          snack: 'Перекус',
          dessert: 'Десерт',
        },
        times: {
          quick: 'Быстро',
          normal: 'Норма',
          long: 'Долго',
        }
      },
      button: {
        ask: 'Спросить Котоварчика',
        loading: 'Думаю...',
      },
      suggestions: 'Предложения',
      error: {
        title: 'Ой-ой!',
        generic: 'Что-то пошло не так.',
        settings_btn: 'В настройки',
      }
    },
    recipe: {
      time: 'мин',
      ingredients: 'Ингредиенты',
      instructions: 'Инструкции',
      mark_cooked: 'Приготовлено!',
      back: 'Назад',
      not_found: 'Рецепт не найден. Вернитесь и создайте снова!',
      difficulty: {
        easy: 'Легко',
        medium: 'Средне',
        fancy: 'Изысканно',
      }
    },
    favourites: {
      title: 'Вкусняшки',
      subtitle: 'Кулинарный журнал.',
      tabs: {
        saved: 'Сохраненные',
        history: 'История',
      },
      empty_saved: 'Пока нет любимых рецептов.',
      empty_history: "Ничего еще не готовили?",
      cooked_on: 'Приготовлено',
    },
    settings: {
      title: 'Настройки',
      api_key: {
        title: 'Ключ Gemini API',
        desc: 'Нужен для создания рецептов.',
        stored: 'Ключ хранится только на устройстве.',
      },
      units: {
        title: 'Единицы',
        desc: 'Метрические или Имперские',
      },
      theme: {
        title: 'Тема',
        desc: 'Светлая или Темная',
      },
      language: {
        title: 'Язык',
        desc: 'Интерфейс и Рецепты',
      },
      footer: {
        version: 'Котоварчик v1.0',
        made_with: 'Сделано с теплом и кодом',
      }
    }
  }
};
