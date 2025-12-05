
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Company
 * 
 */
export type Company = $Result.DefaultSelection<Prisma.$CompanyPayload>
/**
 * Model InterviewQuestion
 * 
 */
export type InterviewQuestion = $Result.DefaultSelection<Prisma.$InterviewQuestionPayload>
/**
 * Model FavoriteQuestion
 * 
 */
export type FavoriteQuestion = $Result.DefaultSelection<Prisma.$FavoriteQuestionPayload>
/**
 * Model FavoriteCompany
 * 
 */
export type FavoriteCompany = $Result.DefaultSelection<Prisma.$FavoriteCompanyPayload>
/**
 * Model UserContributedQuestion
 * 
 */
export type UserContributedQuestion = $Result.DefaultSelection<Prisma.$UserContributedQuestionPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.company`: Exposes CRUD operations for the **Company** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Companies
    * const companies = await prisma.company.findMany()
    * ```
    */
  get company(): Prisma.CompanyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.interviewQuestion`: Exposes CRUD operations for the **InterviewQuestion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more InterviewQuestions
    * const interviewQuestions = await prisma.interviewQuestion.findMany()
    * ```
    */
  get interviewQuestion(): Prisma.InterviewQuestionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.favoriteQuestion`: Exposes CRUD operations for the **FavoriteQuestion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FavoriteQuestions
    * const favoriteQuestions = await prisma.favoriteQuestion.findMany()
    * ```
    */
  get favoriteQuestion(): Prisma.FavoriteQuestionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.favoriteCompany`: Exposes CRUD operations for the **FavoriteCompany** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FavoriteCompanies
    * const favoriteCompanies = await prisma.favoriteCompany.findMany()
    * ```
    */
  get favoriteCompany(): Prisma.FavoriteCompanyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.userContributedQuestion`: Exposes CRUD operations for the **UserContributedQuestion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more UserContributedQuestions
    * const userContributedQuestions = await prisma.userContributedQuestion.findMany()
    * ```
    */
  get userContributedQuestion(): Prisma.UserContributedQuestionDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.1.0
   * Query Engine version: ab635e6b9d606fa5c8fb8b1a7f909c3c3c1c98ba
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Company: 'Company',
    InterviewQuestion: 'InterviewQuestion',
    FavoriteQuestion: 'FavoriteQuestion',
    FavoriteCompany: 'FavoriteCompany',
    UserContributedQuestion: 'UserContributedQuestion'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "company" | "interviewQuestion" | "favoriteQuestion" | "favoriteCompany" | "userContributedQuestion"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Company: {
        payload: Prisma.$CompanyPayload<ExtArgs>
        fields: Prisma.CompanyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CompanyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CompanyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          findFirst: {
            args: Prisma.CompanyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CompanyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          findMany: {
            args: Prisma.CompanyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>[]
          }
          create: {
            args: Prisma.CompanyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          createMany: {
            args: Prisma.CompanyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CompanyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>[]
          }
          delete: {
            args: Prisma.CompanyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          update: {
            args: Prisma.CompanyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          deleteMany: {
            args: Prisma.CompanyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CompanyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CompanyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>[]
          }
          upsert: {
            args: Prisma.CompanyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          aggregate: {
            args: Prisma.CompanyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCompany>
          }
          groupBy: {
            args: Prisma.CompanyGroupByArgs<ExtArgs>
            result: $Utils.Optional<CompanyGroupByOutputType>[]
          }
          count: {
            args: Prisma.CompanyCountArgs<ExtArgs>
            result: $Utils.Optional<CompanyCountAggregateOutputType> | number
          }
        }
      }
      InterviewQuestion: {
        payload: Prisma.$InterviewQuestionPayload<ExtArgs>
        fields: Prisma.InterviewQuestionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InterviewQuestionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InterviewQuestionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>
          }
          findFirst: {
            args: Prisma.InterviewQuestionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InterviewQuestionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>
          }
          findMany: {
            args: Prisma.InterviewQuestionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>[]
          }
          create: {
            args: Prisma.InterviewQuestionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>
          }
          createMany: {
            args: Prisma.InterviewQuestionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InterviewQuestionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>[]
          }
          delete: {
            args: Prisma.InterviewQuestionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>
          }
          update: {
            args: Prisma.InterviewQuestionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>
          }
          deleteMany: {
            args: Prisma.InterviewQuestionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InterviewQuestionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InterviewQuestionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>[]
          }
          upsert: {
            args: Prisma.InterviewQuestionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>
          }
          aggregate: {
            args: Prisma.InterviewQuestionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInterviewQuestion>
          }
          groupBy: {
            args: Prisma.InterviewQuestionGroupByArgs<ExtArgs>
            result: $Utils.Optional<InterviewQuestionGroupByOutputType>[]
          }
          count: {
            args: Prisma.InterviewQuestionCountArgs<ExtArgs>
            result: $Utils.Optional<InterviewQuestionCountAggregateOutputType> | number
          }
        }
      }
      FavoriteQuestion: {
        payload: Prisma.$FavoriteQuestionPayload<ExtArgs>
        fields: Prisma.FavoriteQuestionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FavoriteQuestionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteQuestionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FavoriteQuestionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteQuestionPayload>
          }
          findFirst: {
            args: Prisma.FavoriteQuestionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteQuestionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FavoriteQuestionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteQuestionPayload>
          }
          findMany: {
            args: Prisma.FavoriteQuestionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteQuestionPayload>[]
          }
          create: {
            args: Prisma.FavoriteQuestionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteQuestionPayload>
          }
          createMany: {
            args: Prisma.FavoriteQuestionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FavoriteQuestionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteQuestionPayload>[]
          }
          delete: {
            args: Prisma.FavoriteQuestionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteQuestionPayload>
          }
          update: {
            args: Prisma.FavoriteQuestionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteQuestionPayload>
          }
          deleteMany: {
            args: Prisma.FavoriteQuestionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FavoriteQuestionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FavoriteQuestionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteQuestionPayload>[]
          }
          upsert: {
            args: Prisma.FavoriteQuestionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteQuestionPayload>
          }
          aggregate: {
            args: Prisma.FavoriteQuestionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFavoriteQuestion>
          }
          groupBy: {
            args: Prisma.FavoriteQuestionGroupByArgs<ExtArgs>
            result: $Utils.Optional<FavoriteQuestionGroupByOutputType>[]
          }
          count: {
            args: Prisma.FavoriteQuestionCountArgs<ExtArgs>
            result: $Utils.Optional<FavoriteQuestionCountAggregateOutputType> | number
          }
        }
      }
      FavoriteCompany: {
        payload: Prisma.$FavoriteCompanyPayload<ExtArgs>
        fields: Prisma.FavoriteCompanyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FavoriteCompanyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteCompanyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FavoriteCompanyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteCompanyPayload>
          }
          findFirst: {
            args: Prisma.FavoriteCompanyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteCompanyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FavoriteCompanyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteCompanyPayload>
          }
          findMany: {
            args: Prisma.FavoriteCompanyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteCompanyPayload>[]
          }
          create: {
            args: Prisma.FavoriteCompanyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteCompanyPayload>
          }
          createMany: {
            args: Prisma.FavoriteCompanyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FavoriteCompanyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteCompanyPayload>[]
          }
          delete: {
            args: Prisma.FavoriteCompanyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteCompanyPayload>
          }
          update: {
            args: Prisma.FavoriteCompanyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteCompanyPayload>
          }
          deleteMany: {
            args: Prisma.FavoriteCompanyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FavoriteCompanyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FavoriteCompanyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteCompanyPayload>[]
          }
          upsert: {
            args: Prisma.FavoriteCompanyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FavoriteCompanyPayload>
          }
          aggregate: {
            args: Prisma.FavoriteCompanyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFavoriteCompany>
          }
          groupBy: {
            args: Prisma.FavoriteCompanyGroupByArgs<ExtArgs>
            result: $Utils.Optional<FavoriteCompanyGroupByOutputType>[]
          }
          count: {
            args: Prisma.FavoriteCompanyCountArgs<ExtArgs>
            result: $Utils.Optional<FavoriteCompanyCountAggregateOutputType> | number
          }
        }
      }
      UserContributedQuestion: {
        payload: Prisma.$UserContributedQuestionPayload<ExtArgs>
        fields: Prisma.UserContributedQuestionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserContributedQuestionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserContributedQuestionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserContributedQuestionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserContributedQuestionPayload>
          }
          findFirst: {
            args: Prisma.UserContributedQuestionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserContributedQuestionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserContributedQuestionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserContributedQuestionPayload>
          }
          findMany: {
            args: Prisma.UserContributedQuestionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserContributedQuestionPayload>[]
          }
          create: {
            args: Prisma.UserContributedQuestionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserContributedQuestionPayload>
          }
          createMany: {
            args: Prisma.UserContributedQuestionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserContributedQuestionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserContributedQuestionPayload>[]
          }
          delete: {
            args: Prisma.UserContributedQuestionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserContributedQuestionPayload>
          }
          update: {
            args: Prisma.UserContributedQuestionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserContributedQuestionPayload>
          }
          deleteMany: {
            args: Prisma.UserContributedQuestionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserContributedQuestionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserContributedQuestionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserContributedQuestionPayload>[]
          }
          upsert: {
            args: Prisma.UserContributedQuestionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserContributedQuestionPayload>
          }
          aggregate: {
            args: Prisma.UserContributedQuestionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUserContributedQuestion>
          }
          groupBy: {
            args: Prisma.UserContributedQuestionGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserContributedQuestionGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserContributedQuestionCountArgs<ExtArgs>
            result: $Utils.Optional<UserContributedQuestionCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    company?: CompanyOmit
    interviewQuestion?: InterviewQuestionOmit
    favoriteQuestion?: FavoriteQuestionOmit
    favoriteCompany?: FavoriteCompanyOmit
    userContributedQuestion?: UserContributedQuestionOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    favoriteQuestions: number
    favoriteCompanies: number
    contributions: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    favoriteQuestions?: boolean | UserCountOutputTypeCountFavoriteQuestionsArgs
    favoriteCompanies?: boolean | UserCountOutputTypeCountFavoriteCompaniesArgs
    contributions?: boolean | UserCountOutputTypeCountContributionsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountFavoriteQuestionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FavoriteQuestionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountFavoriteCompaniesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FavoriteCompanyWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountContributionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserContributedQuestionWhereInput
  }


  /**
   * Count Type CompanyCountOutputType
   */

  export type CompanyCountOutputType = {
    questions: number
    favoriteBy: number
    contributions: number
  }

  export type CompanyCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    questions?: boolean | CompanyCountOutputTypeCountQuestionsArgs
    favoriteBy?: boolean | CompanyCountOutputTypeCountFavoriteByArgs
    contributions?: boolean | CompanyCountOutputTypeCountContributionsArgs
  }

  // Custom InputTypes
  /**
   * CompanyCountOutputType without action
   */
  export type CompanyCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyCountOutputType
     */
    select?: CompanyCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CompanyCountOutputType without action
   */
  export type CompanyCountOutputTypeCountQuestionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InterviewQuestionWhereInput
  }

  /**
   * CompanyCountOutputType without action
   */
  export type CompanyCountOutputTypeCountFavoriteByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FavoriteCompanyWhereInput
  }

  /**
   * CompanyCountOutputType without action
   */
  export type CompanyCountOutputTypeCountContributionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserContributedQuestionWhereInput
  }


  /**
   * Count Type InterviewQuestionCountOutputType
   */

  export type InterviewQuestionCountOutputType = {
    favoritedBy: number
  }

  export type InterviewQuestionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    favoritedBy?: boolean | InterviewQuestionCountOutputTypeCountFavoritedByArgs
  }

  // Custom InputTypes
  /**
   * InterviewQuestionCountOutputType without action
   */
  export type InterviewQuestionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestionCountOutputType
     */
    select?: InterviewQuestionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * InterviewQuestionCountOutputType without action
   */
  export type InterviewQuestionCountOutputTypeCountFavoritedByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FavoriteQuestionWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    username: string | null
    email: string | null
    passwordHash: string | null
    createdAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    username: string | null
    email: string | null
    passwordHash: string | null
    createdAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    username: number
    email: number
    passwordHash: number
    createdAt: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    username?: true
    email?: true
    passwordHash?: true
    createdAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    username?: true
    email?: true
    passwordHash?: true
    createdAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    username?: true
    email?: true
    passwordHash?: true
    createdAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    username: string
    email: string
    passwordHash: string | null
    createdAt: Date
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    email?: boolean
    passwordHash?: boolean
    createdAt?: boolean
    favoriteQuestions?: boolean | User$favoriteQuestionsArgs<ExtArgs>
    favoriteCompanies?: boolean | User$favoriteCompaniesArgs<ExtArgs>
    contributions?: boolean | User$contributionsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    email?: boolean
    passwordHash?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    email?: boolean
    passwordHash?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    username?: boolean
    email?: boolean
    passwordHash?: boolean
    createdAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "username" | "email" | "passwordHash" | "createdAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    favoriteQuestions?: boolean | User$favoriteQuestionsArgs<ExtArgs>
    favoriteCompanies?: boolean | User$favoriteCompaniesArgs<ExtArgs>
    contributions?: boolean | User$contributionsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      favoriteQuestions: Prisma.$FavoriteQuestionPayload<ExtArgs>[]
      favoriteCompanies: Prisma.$FavoriteCompanyPayload<ExtArgs>[]
      contributions: Prisma.$UserContributedQuestionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      username: string
      email: string
      passwordHash: string | null
      createdAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    favoriteQuestions<T extends User$favoriteQuestionsArgs<ExtArgs> = {}>(args?: Subset<T, User$favoriteQuestionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FavoriteQuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    favoriteCompanies<T extends User$favoriteCompaniesArgs<ExtArgs> = {}>(args?: Subset<T, User$favoriteCompaniesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FavoriteCompanyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    contributions<T extends User$contributionsArgs<ExtArgs> = {}>(args?: Subset<T, User$contributionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserContributedQuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly username: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly passwordHash: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.favoriteQuestions
   */
  export type User$favoriteQuestionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteQuestion
     */
    select?: FavoriteQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteQuestion
     */
    omit?: FavoriteQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteQuestionInclude<ExtArgs> | null
    where?: FavoriteQuestionWhereInput
    orderBy?: FavoriteQuestionOrderByWithRelationInput | FavoriteQuestionOrderByWithRelationInput[]
    cursor?: FavoriteQuestionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FavoriteQuestionScalarFieldEnum | FavoriteQuestionScalarFieldEnum[]
  }

  /**
   * User.favoriteCompanies
   */
  export type User$favoriteCompaniesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteCompany
     */
    select?: FavoriteCompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteCompany
     */
    omit?: FavoriteCompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteCompanyInclude<ExtArgs> | null
    where?: FavoriteCompanyWhereInput
    orderBy?: FavoriteCompanyOrderByWithRelationInput | FavoriteCompanyOrderByWithRelationInput[]
    cursor?: FavoriteCompanyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FavoriteCompanyScalarFieldEnum | FavoriteCompanyScalarFieldEnum[]
  }

  /**
   * User.contributions
   */
  export type User$contributionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserContributedQuestion
     */
    select?: UserContributedQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserContributedQuestion
     */
    omit?: UserContributedQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserContributedQuestionInclude<ExtArgs> | null
    where?: UserContributedQuestionWhereInput
    orderBy?: UserContributedQuestionOrderByWithRelationInput | UserContributedQuestionOrderByWithRelationInput[]
    cursor?: UserContributedQuestionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserContributedQuestionScalarFieldEnum | UserContributedQuestionScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Company
   */

  export type AggregateCompany = {
    _count: CompanyCountAggregateOutputType | null
    _avg: CompanyAvgAggregateOutputType | null
    _sum: CompanySumAggregateOutputType | null
    _min: CompanyMinAggregateOutputType | null
    _max: CompanyMaxAggregateOutputType | null
  }

  export type CompanyAvgAggregateOutputType = {
    id: number | null
  }

  export type CompanySumAggregateOutputType = {
    id: number | null
  }

  export type CompanyMinAggregateOutputType = {
    id: number | null
    name: string | null
    slug: string | null
    description: string | null
    location: string | null
    industry: string | null
  }

  export type CompanyMaxAggregateOutputType = {
    id: number | null
    name: string | null
    slug: string | null
    description: string | null
    location: string | null
    industry: string | null
  }

  export type CompanyCountAggregateOutputType = {
    id: number
    name: number
    slug: number
    description: number
    location: number
    industry: number
    _all: number
  }


  export type CompanyAvgAggregateInputType = {
    id?: true
  }

  export type CompanySumAggregateInputType = {
    id?: true
  }

  export type CompanyMinAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    description?: true
    location?: true
    industry?: true
  }

  export type CompanyMaxAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    description?: true
    location?: true
    industry?: true
  }

  export type CompanyCountAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    description?: true
    location?: true
    industry?: true
    _all?: true
  }

  export type CompanyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Company to aggregate.
     */
    where?: CompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Companies to fetch.
     */
    orderBy?: CompanyOrderByWithRelationInput | CompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Companies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Companies
    **/
    _count?: true | CompanyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CompanyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CompanySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CompanyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CompanyMaxAggregateInputType
  }

  export type GetCompanyAggregateType<T extends CompanyAggregateArgs> = {
        [P in keyof T & keyof AggregateCompany]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCompany[P]>
      : GetScalarType<T[P], AggregateCompany[P]>
  }




  export type CompanyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CompanyWhereInput
    orderBy?: CompanyOrderByWithAggregationInput | CompanyOrderByWithAggregationInput[]
    by: CompanyScalarFieldEnum[] | CompanyScalarFieldEnum
    having?: CompanyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CompanyCountAggregateInputType | true
    _avg?: CompanyAvgAggregateInputType
    _sum?: CompanySumAggregateInputType
    _min?: CompanyMinAggregateInputType
    _max?: CompanyMaxAggregateInputType
  }

  export type CompanyGroupByOutputType = {
    id: number
    name: string
    slug: string
    description: string | null
    location: string | null
    industry: string | null
    _count: CompanyCountAggregateOutputType | null
    _avg: CompanyAvgAggregateOutputType | null
    _sum: CompanySumAggregateOutputType | null
    _min: CompanyMinAggregateOutputType | null
    _max: CompanyMaxAggregateOutputType | null
  }

  type GetCompanyGroupByPayload<T extends CompanyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CompanyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CompanyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CompanyGroupByOutputType[P]>
            : GetScalarType<T[P], CompanyGroupByOutputType[P]>
        }
      >
    >


  export type CompanySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    description?: boolean
    location?: boolean
    industry?: boolean
    questions?: boolean | Company$questionsArgs<ExtArgs>
    favoriteBy?: boolean | Company$favoriteByArgs<ExtArgs>
    contributions?: boolean | Company$contributionsArgs<ExtArgs>
    _count?: boolean | CompanyCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["company"]>

  export type CompanySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    description?: boolean
    location?: boolean
    industry?: boolean
  }, ExtArgs["result"]["company"]>

  export type CompanySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    description?: boolean
    location?: boolean
    industry?: boolean
  }, ExtArgs["result"]["company"]>

  export type CompanySelectScalar = {
    id?: boolean
    name?: boolean
    slug?: boolean
    description?: boolean
    location?: boolean
    industry?: boolean
  }

  export type CompanyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "slug" | "description" | "location" | "industry", ExtArgs["result"]["company"]>
  export type CompanyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    questions?: boolean | Company$questionsArgs<ExtArgs>
    favoriteBy?: boolean | Company$favoriteByArgs<ExtArgs>
    contributions?: boolean | Company$contributionsArgs<ExtArgs>
    _count?: boolean | CompanyCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CompanyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type CompanyIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CompanyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Company"
    objects: {
      questions: Prisma.$InterviewQuestionPayload<ExtArgs>[]
      favoriteBy: Prisma.$FavoriteCompanyPayload<ExtArgs>[]
      contributions: Prisma.$UserContributedQuestionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      slug: string
      description: string | null
      location: string | null
      industry: string | null
    }, ExtArgs["result"]["company"]>
    composites: {}
  }

  type CompanyGetPayload<S extends boolean | null | undefined | CompanyDefaultArgs> = $Result.GetResult<Prisma.$CompanyPayload, S>

  type CompanyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CompanyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CompanyCountAggregateInputType | true
    }

  export interface CompanyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Company'], meta: { name: 'Company' } }
    /**
     * Find zero or one Company that matches the filter.
     * @param {CompanyFindUniqueArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CompanyFindUniqueArgs>(args: SelectSubset<T, CompanyFindUniqueArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Company that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CompanyFindUniqueOrThrowArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CompanyFindUniqueOrThrowArgs>(args: SelectSubset<T, CompanyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Company that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyFindFirstArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CompanyFindFirstArgs>(args?: SelectSubset<T, CompanyFindFirstArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Company that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyFindFirstOrThrowArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CompanyFindFirstOrThrowArgs>(args?: SelectSubset<T, CompanyFindFirstOrThrowArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Companies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Companies
     * const companies = await prisma.company.findMany()
     * 
     * // Get first 10 Companies
     * const companies = await prisma.company.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const companyWithIdOnly = await prisma.company.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CompanyFindManyArgs>(args?: SelectSubset<T, CompanyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Company.
     * @param {CompanyCreateArgs} args - Arguments to create a Company.
     * @example
     * // Create one Company
     * const Company = await prisma.company.create({
     *   data: {
     *     // ... data to create a Company
     *   }
     * })
     * 
     */
    create<T extends CompanyCreateArgs>(args: SelectSubset<T, CompanyCreateArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Companies.
     * @param {CompanyCreateManyArgs} args - Arguments to create many Companies.
     * @example
     * // Create many Companies
     * const company = await prisma.company.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CompanyCreateManyArgs>(args?: SelectSubset<T, CompanyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Companies and returns the data saved in the database.
     * @param {CompanyCreateManyAndReturnArgs} args - Arguments to create many Companies.
     * @example
     * // Create many Companies
     * const company = await prisma.company.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Companies and only return the `id`
     * const companyWithIdOnly = await prisma.company.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CompanyCreateManyAndReturnArgs>(args?: SelectSubset<T, CompanyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Company.
     * @param {CompanyDeleteArgs} args - Arguments to delete one Company.
     * @example
     * // Delete one Company
     * const Company = await prisma.company.delete({
     *   where: {
     *     // ... filter to delete one Company
     *   }
     * })
     * 
     */
    delete<T extends CompanyDeleteArgs>(args: SelectSubset<T, CompanyDeleteArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Company.
     * @param {CompanyUpdateArgs} args - Arguments to update one Company.
     * @example
     * // Update one Company
     * const company = await prisma.company.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CompanyUpdateArgs>(args: SelectSubset<T, CompanyUpdateArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Companies.
     * @param {CompanyDeleteManyArgs} args - Arguments to filter Companies to delete.
     * @example
     * // Delete a few Companies
     * const { count } = await prisma.company.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CompanyDeleteManyArgs>(args?: SelectSubset<T, CompanyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Companies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Companies
     * const company = await prisma.company.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CompanyUpdateManyArgs>(args: SelectSubset<T, CompanyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Companies and returns the data updated in the database.
     * @param {CompanyUpdateManyAndReturnArgs} args - Arguments to update many Companies.
     * @example
     * // Update many Companies
     * const company = await prisma.company.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Companies and only return the `id`
     * const companyWithIdOnly = await prisma.company.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CompanyUpdateManyAndReturnArgs>(args: SelectSubset<T, CompanyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Company.
     * @param {CompanyUpsertArgs} args - Arguments to update or create a Company.
     * @example
     * // Update or create a Company
     * const company = await prisma.company.upsert({
     *   create: {
     *     // ... data to create a Company
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Company we want to update
     *   }
     * })
     */
    upsert<T extends CompanyUpsertArgs>(args: SelectSubset<T, CompanyUpsertArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Companies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyCountArgs} args - Arguments to filter Companies to count.
     * @example
     * // Count the number of Companies
     * const count = await prisma.company.count({
     *   where: {
     *     // ... the filter for the Companies we want to count
     *   }
     * })
    **/
    count<T extends CompanyCountArgs>(
      args?: Subset<T, CompanyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CompanyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Company.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CompanyAggregateArgs>(args: Subset<T, CompanyAggregateArgs>): Prisma.PrismaPromise<GetCompanyAggregateType<T>>

    /**
     * Group by Company.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CompanyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CompanyGroupByArgs['orderBy'] }
        : { orderBy?: CompanyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CompanyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCompanyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Company model
   */
  readonly fields: CompanyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Company.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CompanyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    questions<T extends Company$questionsArgs<ExtArgs> = {}>(args?: Subset<T, Company$questionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    favoriteBy<T extends Company$favoriteByArgs<ExtArgs> = {}>(args?: Subset<T, Company$favoriteByArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FavoriteCompanyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    contributions<T extends Company$contributionsArgs<ExtArgs> = {}>(args?: Subset<T, Company$contributionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserContributedQuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Company model
   */
  interface CompanyFieldRefs {
    readonly id: FieldRef<"Company", 'Int'>
    readonly name: FieldRef<"Company", 'String'>
    readonly slug: FieldRef<"Company", 'String'>
    readonly description: FieldRef<"Company", 'String'>
    readonly location: FieldRef<"Company", 'String'>
    readonly industry: FieldRef<"Company", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Company findUnique
   */
  export type CompanyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter, which Company to fetch.
     */
    where: CompanyWhereUniqueInput
  }

  /**
   * Company findUniqueOrThrow
   */
  export type CompanyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter, which Company to fetch.
     */
    where: CompanyWhereUniqueInput
  }

  /**
   * Company findFirst
   */
  export type CompanyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter, which Company to fetch.
     */
    where?: CompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Companies to fetch.
     */
    orderBy?: CompanyOrderByWithRelationInput | CompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Companies.
     */
    cursor?: CompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Companies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Companies.
     */
    distinct?: CompanyScalarFieldEnum | CompanyScalarFieldEnum[]
  }

  /**
   * Company findFirstOrThrow
   */
  export type CompanyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter, which Company to fetch.
     */
    where?: CompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Companies to fetch.
     */
    orderBy?: CompanyOrderByWithRelationInput | CompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Companies.
     */
    cursor?: CompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Companies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Companies.
     */
    distinct?: CompanyScalarFieldEnum | CompanyScalarFieldEnum[]
  }

  /**
   * Company findMany
   */
  export type CompanyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter, which Companies to fetch.
     */
    where?: CompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Companies to fetch.
     */
    orderBy?: CompanyOrderByWithRelationInput | CompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Companies.
     */
    cursor?: CompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Companies.
     */
    skip?: number
    distinct?: CompanyScalarFieldEnum | CompanyScalarFieldEnum[]
  }

  /**
   * Company create
   */
  export type CompanyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * The data needed to create a Company.
     */
    data: XOR<CompanyCreateInput, CompanyUncheckedCreateInput>
  }

  /**
   * Company createMany
   */
  export type CompanyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Companies.
     */
    data: CompanyCreateManyInput | CompanyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Company createManyAndReturn
   */
  export type CompanyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * The data used to create many Companies.
     */
    data: CompanyCreateManyInput | CompanyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Company update
   */
  export type CompanyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * The data needed to update a Company.
     */
    data: XOR<CompanyUpdateInput, CompanyUncheckedUpdateInput>
    /**
     * Choose, which Company to update.
     */
    where: CompanyWhereUniqueInput
  }

  /**
   * Company updateMany
   */
  export type CompanyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Companies.
     */
    data: XOR<CompanyUpdateManyMutationInput, CompanyUncheckedUpdateManyInput>
    /**
     * Filter which Companies to update
     */
    where?: CompanyWhereInput
    /**
     * Limit how many Companies to update.
     */
    limit?: number
  }

  /**
   * Company updateManyAndReturn
   */
  export type CompanyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * The data used to update Companies.
     */
    data: XOR<CompanyUpdateManyMutationInput, CompanyUncheckedUpdateManyInput>
    /**
     * Filter which Companies to update
     */
    where?: CompanyWhereInput
    /**
     * Limit how many Companies to update.
     */
    limit?: number
  }

  /**
   * Company upsert
   */
  export type CompanyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * The filter to search for the Company to update in case it exists.
     */
    where: CompanyWhereUniqueInput
    /**
     * In case the Company found by the `where` argument doesn't exist, create a new Company with this data.
     */
    create: XOR<CompanyCreateInput, CompanyUncheckedCreateInput>
    /**
     * In case the Company was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CompanyUpdateInput, CompanyUncheckedUpdateInput>
  }

  /**
   * Company delete
   */
  export type CompanyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter which Company to delete.
     */
    where: CompanyWhereUniqueInput
  }

  /**
   * Company deleteMany
   */
  export type CompanyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Companies to delete
     */
    where?: CompanyWhereInput
    /**
     * Limit how many Companies to delete.
     */
    limit?: number
  }

  /**
   * Company.questions
   */
  export type Company$questionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    where?: InterviewQuestionWhereInput
    orderBy?: InterviewQuestionOrderByWithRelationInput | InterviewQuestionOrderByWithRelationInput[]
    cursor?: InterviewQuestionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InterviewQuestionScalarFieldEnum | InterviewQuestionScalarFieldEnum[]
  }

  /**
   * Company.favoriteBy
   */
  export type Company$favoriteByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteCompany
     */
    select?: FavoriteCompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteCompany
     */
    omit?: FavoriteCompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteCompanyInclude<ExtArgs> | null
    where?: FavoriteCompanyWhereInput
    orderBy?: FavoriteCompanyOrderByWithRelationInput | FavoriteCompanyOrderByWithRelationInput[]
    cursor?: FavoriteCompanyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FavoriteCompanyScalarFieldEnum | FavoriteCompanyScalarFieldEnum[]
  }

  /**
   * Company.contributions
   */
  export type Company$contributionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserContributedQuestion
     */
    select?: UserContributedQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserContributedQuestion
     */
    omit?: UserContributedQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserContributedQuestionInclude<ExtArgs> | null
    where?: UserContributedQuestionWhereInput
    orderBy?: UserContributedQuestionOrderByWithRelationInput | UserContributedQuestionOrderByWithRelationInput[]
    cursor?: UserContributedQuestionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserContributedQuestionScalarFieldEnum | UserContributedQuestionScalarFieldEnum[]
  }

  /**
   * Company without action
   */
  export type CompanyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
  }


  /**
   * Model InterviewQuestion
   */

  export type AggregateInterviewQuestion = {
    _count: InterviewQuestionCountAggregateOutputType | null
    _avg: InterviewQuestionAvgAggregateOutputType | null
    _sum: InterviewQuestionSumAggregateOutputType | null
    _min: InterviewQuestionMinAggregateOutputType | null
    _max: InterviewQuestionMaxAggregateOutputType | null
  }

  export type InterviewQuestionAvgAggregateOutputType = {
    id: number | null
    companyId: number | null
  }

  export type InterviewQuestionSumAggregateOutputType = {
    id: number | null
    companyId: number | null
  }

  export type InterviewQuestionMinAggregateOutputType = {
    id: number | null
    companyId: number | null
    questionText: string | null
    questionType: string | null
    difficulty: string | null
    role: string | null
    interviewDate: string | null
  }

  export type InterviewQuestionMaxAggregateOutputType = {
    id: number | null
    companyId: number | null
    questionText: string | null
    questionType: string | null
    difficulty: string | null
    role: string | null
    interviewDate: string | null
  }

  export type InterviewQuestionCountAggregateOutputType = {
    id: number
    companyId: number
    questionText: number
    questionType: number
    difficulty: number
    role: number
    interviewDate: number
    _all: number
  }


  export type InterviewQuestionAvgAggregateInputType = {
    id?: true
    companyId?: true
  }

  export type InterviewQuestionSumAggregateInputType = {
    id?: true
    companyId?: true
  }

  export type InterviewQuestionMinAggregateInputType = {
    id?: true
    companyId?: true
    questionText?: true
    questionType?: true
    difficulty?: true
    role?: true
    interviewDate?: true
  }

  export type InterviewQuestionMaxAggregateInputType = {
    id?: true
    companyId?: true
    questionText?: true
    questionType?: true
    difficulty?: true
    role?: true
    interviewDate?: true
  }

  export type InterviewQuestionCountAggregateInputType = {
    id?: true
    companyId?: true
    questionText?: true
    questionType?: true
    difficulty?: true
    role?: true
    interviewDate?: true
    _all?: true
  }

  export type InterviewQuestionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InterviewQuestion to aggregate.
     */
    where?: InterviewQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewQuestions to fetch.
     */
    orderBy?: InterviewQuestionOrderByWithRelationInput | InterviewQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InterviewQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned InterviewQuestions
    **/
    _count?: true | InterviewQuestionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InterviewQuestionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InterviewQuestionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InterviewQuestionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InterviewQuestionMaxAggregateInputType
  }

  export type GetInterviewQuestionAggregateType<T extends InterviewQuestionAggregateArgs> = {
        [P in keyof T & keyof AggregateInterviewQuestion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInterviewQuestion[P]>
      : GetScalarType<T[P], AggregateInterviewQuestion[P]>
  }




  export type InterviewQuestionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InterviewQuestionWhereInput
    orderBy?: InterviewQuestionOrderByWithAggregationInput | InterviewQuestionOrderByWithAggregationInput[]
    by: InterviewQuestionScalarFieldEnum[] | InterviewQuestionScalarFieldEnum
    having?: InterviewQuestionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InterviewQuestionCountAggregateInputType | true
    _avg?: InterviewQuestionAvgAggregateInputType
    _sum?: InterviewQuestionSumAggregateInputType
    _min?: InterviewQuestionMinAggregateInputType
    _max?: InterviewQuestionMaxAggregateInputType
  }

  export type InterviewQuestionGroupByOutputType = {
    id: number
    companyId: number
    questionText: string
    questionType: string
    difficulty: string
    role: string | null
    interviewDate: string | null
    _count: InterviewQuestionCountAggregateOutputType | null
    _avg: InterviewQuestionAvgAggregateOutputType | null
    _sum: InterviewQuestionSumAggregateOutputType | null
    _min: InterviewQuestionMinAggregateOutputType | null
    _max: InterviewQuestionMaxAggregateOutputType | null
  }

  type GetInterviewQuestionGroupByPayload<T extends InterviewQuestionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InterviewQuestionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InterviewQuestionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InterviewQuestionGroupByOutputType[P]>
            : GetScalarType<T[P], InterviewQuestionGroupByOutputType[P]>
        }
      >
    >


  export type InterviewQuestionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    questionText?: boolean
    questionType?: boolean
    difficulty?: boolean
    role?: boolean
    interviewDate?: boolean
    company?: boolean | CompanyDefaultArgs<ExtArgs>
    favoritedBy?: boolean | InterviewQuestion$favoritedByArgs<ExtArgs>
    _count?: boolean | InterviewQuestionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["interviewQuestion"]>

  export type InterviewQuestionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    questionText?: boolean
    questionType?: boolean
    difficulty?: boolean
    role?: boolean
    interviewDate?: boolean
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["interviewQuestion"]>

  export type InterviewQuestionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    questionText?: boolean
    questionType?: boolean
    difficulty?: boolean
    role?: boolean
    interviewDate?: boolean
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["interviewQuestion"]>

  export type InterviewQuestionSelectScalar = {
    id?: boolean
    companyId?: boolean
    questionText?: boolean
    questionType?: boolean
    difficulty?: boolean
    role?: boolean
    interviewDate?: boolean
  }

  export type InterviewQuestionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "companyId" | "questionText" | "questionType" | "difficulty" | "role" | "interviewDate", ExtArgs["result"]["interviewQuestion"]>
  export type InterviewQuestionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    company?: boolean | CompanyDefaultArgs<ExtArgs>
    favoritedBy?: boolean | InterviewQuestion$favoritedByArgs<ExtArgs>
    _count?: boolean | InterviewQuestionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type InterviewQuestionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }
  export type InterviewQuestionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }

  export type $InterviewQuestionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "InterviewQuestion"
    objects: {
      company: Prisma.$CompanyPayload<ExtArgs>
      favoritedBy: Prisma.$FavoriteQuestionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      companyId: number
      questionText: string
      questionType: string
      difficulty: string
      role: string | null
      interviewDate: string | null
    }, ExtArgs["result"]["interviewQuestion"]>
    composites: {}
  }

  type InterviewQuestionGetPayload<S extends boolean | null | undefined | InterviewQuestionDefaultArgs> = $Result.GetResult<Prisma.$InterviewQuestionPayload, S>

  type InterviewQuestionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InterviewQuestionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InterviewQuestionCountAggregateInputType | true
    }

  export interface InterviewQuestionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['InterviewQuestion'], meta: { name: 'InterviewQuestion' } }
    /**
     * Find zero or one InterviewQuestion that matches the filter.
     * @param {InterviewQuestionFindUniqueArgs} args - Arguments to find a InterviewQuestion
     * @example
     * // Get one InterviewQuestion
     * const interviewQuestion = await prisma.interviewQuestion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InterviewQuestionFindUniqueArgs>(args: SelectSubset<T, InterviewQuestionFindUniqueArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one InterviewQuestion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InterviewQuestionFindUniqueOrThrowArgs} args - Arguments to find a InterviewQuestion
     * @example
     * // Get one InterviewQuestion
     * const interviewQuestion = await prisma.interviewQuestion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InterviewQuestionFindUniqueOrThrowArgs>(args: SelectSubset<T, InterviewQuestionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InterviewQuestion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewQuestionFindFirstArgs} args - Arguments to find a InterviewQuestion
     * @example
     * // Get one InterviewQuestion
     * const interviewQuestion = await prisma.interviewQuestion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InterviewQuestionFindFirstArgs>(args?: SelectSubset<T, InterviewQuestionFindFirstArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InterviewQuestion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewQuestionFindFirstOrThrowArgs} args - Arguments to find a InterviewQuestion
     * @example
     * // Get one InterviewQuestion
     * const interviewQuestion = await prisma.interviewQuestion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InterviewQuestionFindFirstOrThrowArgs>(args?: SelectSubset<T, InterviewQuestionFindFirstOrThrowArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more InterviewQuestions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewQuestionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all InterviewQuestions
     * const interviewQuestions = await prisma.interviewQuestion.findMany()
     * 
     * // Get first 10 InterviewQuestions
     * const interviewQuestions = await prisma.interviewQuestion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const interviewQuestionWithIdOnly = await prisma.interviewQuestion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InterviewQuestionFindManyArgs>(args?: SelectSubset<T, InterviewQuestionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a InterviewQuestion.
     * @param {InterviewQuestionCreateArgs} args - Arguments to create a InterviewQuestion.
     * @example
     * // Create one InterviewQuestion
     * const InterviewQuestion = await prisma.interviewQuestion.create({
     *   data: {
     *     // ... data to create a InterviewQuestion
     *   }
     * })
     * 
     */
    create<T extends InterviewQuestionCreateArgs>(args: SelectSubset<T, InterviewQuestionCreateArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many InterviewQuestions.
     * @param {InterviewQuestionCreateManyArgs} args - Arguments to create many InterviewQuestions.
     * @example
     * // Create many InterviewQuestions
     * const interviewQuestion = await prisma.interviewQuestion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InterviewQuestionCreateManyArgs>(args?: SelectSubset<T, InterviewQuestionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many InterviewQuestions and returns the data saved in the database.
     * @param {InterviewQuestionCreateManyAndReturnArgs} args - Arguments to create many InterviewQuestions.
     * @example
     * // Create many InterviewQuestions
     * const interviewQuestion = await prisma.interviewQuestion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many InterviewQuestions and only return the `id`
     * const interviewQuestionWithIdOnly = await prisma.interviewQuestion.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InterviewQuestionCreateManyAndReturnArgs>(args?: SelectSubset<T, InterviewQuestionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a InterviewQuestion.
     * @param {InterviewQuestionDeleteArgs} args - Arguments to delete one InterviewQuestion.
     * @example
     * // Delete one InterviewQuestion
     * const InterviewQuestion = await prisma.interviewQuestion.delete({
     *   where: {
     *     // ... filter to delete one InterviewQuestion
     *   }
     * })
     * 
     */
    delete<T extends InterviewQuestionDeleteArgs>(args: SelectSubset<T, InterviewQuestionDeleteArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one InterviewQuestion.
     * @param {InterviewQuestionUpdateArgs} args - Arguments to update one InterviewQuestion.
     * @example
     * // Update one InterviewQuestion
     * const interviewQuestion = await prisma.interviewQuestion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InterviewQuestionUpdateArgs>(args: SelectSubset<T, InterviewQuestionUpdateArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more InterviewQuestions.
     * @param {InterviewQuestionDeleteManyArgs} args - Arguments to filter InterviewQuestions to delete.
     * @example
     * // Delete a few InterviewQuestions
     * const { count } = await prisma.interviewQuestion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InterviewQuestionDeleteManyArgs>(args?: SelectSubset<T, InterviewQuestionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InterviewQuestions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewQuestionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many InterviewQuestions
     * const interviewQuestion = await prisma.interviewQuestion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InterviewQuestionUpdateManyArgs>(args: SelectSubset<T, InterviewQuestionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InterviewQuestions and returns the data updated in the database.
     * @param {InterviewQuestionUpdateManyAndReturnArgs} args - Arguments to update many InterviewQuestions.
     * @example
     * // Update many InterviewQuestions
     * const interviewQuestion = await prisma.interviewQuestion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more InterviewQuestions and only return the `id`
     * const interviewQuestionWithIdOnly = await prisma.interviewQuestion.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InterviewQuestionUpdateManyAndReturnArgs>(args: SelectSubset<T, InterviewQuestionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one InterviewQuestion.
     * @param {InterviewQuestionUpsertArgs} args - Arguments to update or create a InterviewQuestion.
     * @example
     * // Update or create a InterviewQuestion
     * const interviewQuestion = await prisma.interviewQuestion.upsert({
     *   create: {
     *     // ... data to create a InterviewQuestion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the InterviewQuestion we want to update
     *   }
     * })
     */
    upsert<T extends InterviewQuestionUpsertArgs>(args: SelectSubset<T, InterviewQuestionUpsertArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of InterviewQuestions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewQuestionCountArgs} args - Arguments to filter InterviewQuestions to count.
     * @example
     * // Count the number of InterviewQuestions
     * const count = await prisma.interviewQuestion.count({
     *   where: {
     *     // ... the filter for the InterviewQuestions we want to count
     *   }
     * })
    **/
    count<T extends InterviewQuestionCountArgs>(
      args?: Subset<T, InterviewQuestionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InterviewQuestionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a InterviewQuestion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewQuestionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InterviewQuestionAggregateArgs>(args: Subset<T, InterviewQuestionAggregateArgs>): Prisma.PrismaPromise<GetInterviewQuestionAggregateType<T>>

    /**
     * Group by InterviewQuestion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewQuestionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InterviewQuestionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InterviewQuestionGroupByArgs['orderBy'] }
        : { orderBy?: InterviewQuestionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InterviewQuestionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInterviewQuestionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the InterviewQuestion model
   */
  readonly fields: InterviewQuestionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for InterviewQuestion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InterviewQuestionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    company<T extends CompanyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CompanyDefaultArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    favoritedBy<T extends InterviewQuestion$favoritedByArgs<ExtArgs> = {}>(args?: Subset<T, InterviewQuestion$favoritedByArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FavoriteQuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the InterviewQuestion model
   */
  interface InterviewQuestionFieldRefs {
    readonly id: FieldRef<"InterviewQuestion", 'Int'>
    readonly companyId: FieldRef<"InterviewQuestion", 'Int'>
    readonly questionText: FieldRef<"InterviewQuestion", 'String'>
    readonly questionType: FieldRef<"InterviewQuestion", 'String'>
    readonly difficulty: FieldRef<"InterviewQuestion", 'String'>
    readonly role: FieldRef<"InterviewQuestion", 'String'>
    readonly interviewDate: FieldRef<"InterviewQuestion", 'String'>
  }
    

  // Custom InputTypes
  /**
   * InterviewQuestion findUnique
   */
  export type InterviewQuestionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * Filter, which InterviewQuestion to fetch.
     */
    where: InterviewQuestionWhereUniqueInput
  }

  /**
   * InterviewQuestion findUniqueOrThrow
   */
  export type InterviewQuestionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * Filter, which InterviewQuestion to fetch.
     */
    where: InterviewQuestionWhereUniqueInput
  }

  /**
   * InterviewQuestion findFirst
   */
  export type InterviewQuestionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * Filter, which InterviewQuestion to fetch.
     */
    where?: InterviewQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewQuestions to fetch.
     */
    orderBy?: InterviewQuestionOrderByWithRelationInput | InterviewQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InterviewQuestions.
     */
    cursor?: InterviewQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InterviewQuestions.
     */
    distinct?: InterviewQuestionScalarFieldEnum | InterviewQuestionScalarFieldEnum[]
  }

  /**
   * InterviewQuestion findFirstOrThrow
   */
  export type InterviewQuestionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * Filter, which InterviewQuestion to fetch.
     */
    where?: InterviewQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewQuestions to fetch.
     */
    orderBy?: InterviewQuestionOrderByWithRelationInput | InterviewQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InterviewQuestions.
     */
    cursor?: InterviewQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InterviewQuestions.
     */
    distinct?: InterviewQuestionScalarFieldEnum | InterviewQuestionScalarFieldEnum[]
  }

  /**
   * InterviewQuestion findMany
   */
  export type InterviewQuestionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * Filter, which InterviewQuestions to fetch.
     */
    where?: InterviewQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewQuestions to fetch.
     */
    orderBy?: InterviewQuestionOrderByWithRelationInput | InterviewQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing InterviewQuestions.
     */
    cursor?: InterviewQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewQuestions.
     */
    skip?: number
    distinct?: InterviewQuestionScalarFieldEnum | InterviewQuestionScalarFieldEnum[]
  }

  /**
   * InterviewQuestion create
   */
  export type InterviewQuestionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * The data needed to create a InterviewQuestion.
     */
    data: XOR<InterviewQuestionCreateInput, InterviewQuestionUncheckedCreateInput>
  }

  /**
   * InterviewQuestion createMany
   */
  export type InterviewQuestionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many InterviewQuestions.
     */
    data: InterviewQuestionCreateManyInput | InterviewQuestionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * InterviewQuestion createManyAndReturn
   */
  export type InterviewQuestionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * The data used to create many InterviewQuestions.
     */
    data: InterviewQuestionCreateManyInput | InterviewQuestionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * InterviewQuestion update
   */
  export type InterviewQuestionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * The data needed to update a InterviewQuestion.
     */
    data: XOR<InterviewQuestionUpdateInput, InterviewQuestionUncheckedUpdateInput>
    /**
     * Choose, which InterviewQuestion to update.
     */
    where: InterviewQuestionWhereUniqueInput
  }

  /**
   * InterviewQuestion updateMany
   */
  export type InterviewQuestionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update InterviewQuestions.
     */
    data: XOR<InterviewQuestionUpdateManyMutationInput, InterviewQuestionUncheckedUpdateManyInput>
    /**
     * Filter which InterviewQuestions to update
     */
    where?: InterviewQuestionWhereInput
    /**
     * Limit how many InterviewQuestions to update.
     */
    limit?: number
  }

  /**
   * InterviewQuestion updateManyAndReturn
   */
  export type InterviewQuestionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * The data used to update InterviewQuestions.
     */
    data: XOR<InterviewQuestionUpdateManyMutationInput, InterviewQuestionUncheckedUpdateManyInput>
    /**
     * Filter which InterviewQuestions to update
     */
    where?: InterviewQuestionWhereInput
    /**
     * Limit how many InterviewQuestions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * InterviewQuestion upsert
   */
  export type InterviewQuestionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * The filter to search for the InterviewQuestion to update in case it exists.
     */
    where: InterviewQuestionWhereUniqueInput
    /**
     * In case the InterviewQuestion found by the `where` argument doesn't exist, create a new InterviewQuestion with this data.
     */
    create: XOR<InterviewQuestionCreateInput, InterviewQuestionUncheckedCreateInput>
    /**
     * In case the InterviewQuestion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InterviewQuestionUpdateInput, InterviewQuestionUncheckedUpdateInput>
  }

  /**
   * InterviewQuestion delete
   */
  export type InterviewQuestionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * Filter which InterviewQuestion to delete.
     */
    where: InterviewQuestionWhereUniqueInput
  }

  /**
   * InterviewQuestion deleteMany
   */
  export type InterviewQuestionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InterviewQuestions to delete
     */
    where?: InterviewQuestionWhereInput
    /**
     * Limit how many InterviewQuestions to delete.
     */
    limit?: number
  }

  /**
   * InterviewQuestion.favoritedBy
   */
  export type InterviewQuestion$favoritedByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteQuestion
     */
    select?: FavoriteQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteQuestion
     */
    omit?: FavoriteQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteQuestionInclude<ExtArgs> | null
    where?: FavoriteQuestionWhereInput
    orderBy?: FavoriteQuestionOrderByWithRelationInput | FavoriteQuestionOrderByWithRelationInput[]
    cursor?: FavoriteQuestionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FavoriteQuestionScalarFieldEnum | FavoriteQuestionScalarFieldEnum[]
  }

  /**
   * InterviewQuestion without action
   */
  export type InterviewQuestionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
  }


  /**
   * Model FavoriteQuestion
   */

  export type AggregateFavoriteQuestion = {
    _count: FavoriteQuestionCountAggregateOutputType | null
    _avg: FavoriteQuestionAvgAggregateOutputType | null
    _sum: FavoriteQuestionSumAggregateOutputType | null
    _min: FavoriteQuestionMinAggregateOutputType | null
    _max: FavoriteQuestionMaxAggregateOutputType | null
  }

  export type FavoriteQuestionAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    questionId: number | null
  }

  export type FavoriteQuestionSumAggregateOutputType = {
    id: number | null
    userId: number | null
    questionId: number | null
  }

  export type FavoriteQuestionMinAggregateOutputType = {
    id: number | null
    userId: number | null
    questionId: number | null
  }

  export type FavoriteQuestionMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    questionId: number | null
  }

  export type FavoriteQuestionCountAggregateOutputType = {
    id: number
    userId: number
    questionId: number
    _all: number
  }


  export type FavoriteQuestionAvgAggregateInputType = {
    id?: true
    userId?: true
    questionId?: true
  }

  export type FavoriteQuestionSumAggregateInputType = {
    id?: true
    userId?: true
    questionId?: true
  }

  export type FavoriteQuestionMinAggregateInputType = {
    id?: true
    userId?: true
    questionId?: true
  }

  export type FavoriteQuestionMaxAggregateInputType = {
    id?: true
    userId?: true
    questionId?: true
  }

  export type FavoriteQuestionCountAggregateInputType = {
    id?: true
    userId?: true
    questionId?: true
    _all?: true
  }

  export type FavoriteQuestionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FavoriteQuestion to aggregate.
     */
    where?: FavoriteQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FavoriteQuestions to fetch.
     */
    orderBy?: FavoriteQuestionOrderByWithRelationInput | FavoriteQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FavoriteQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FavoriteQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FavoriteQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FavoriteQuestions
    **/
    _count?: true | FavoriteQuestionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FavoriteQuestionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FavoriteQuestionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FavoriteQuestionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FavoriteQuestionMaxAggregateInputType
  }

  export type GetFavoriteQuestionAggregateType<T extends FavoriteQuestionAggregateArgs> = {
        [P in keyof T & keyof AggregateFavoriteQuestion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFavoriteQuestion[P]>
      : GetScalarType<T[P], AggregateFavoriteQuestion[P]>
  }




  export type FavoriteQuestionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FavoriteQuestionWhereInput
    orderBy?: FavoriteQuestionOrderByWithAggregationInput | FavoriteQuestionOrderByWithAggregationInput[]
    by: FavoriteQuestionScalarFieldEnum[] | FavoriteQuestionScalarFieldEnum
    having?: FavoriteQuestionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FavoriteQuestionCountAggregateInputType | true
    _avg?: FavoriteQuestionAvgAggregateInputType
    _sum?: FavoriteQuestionSumAggregateInputType
    _min?: FavoriteQuestionMinAggregateInputType
    _max?: FavoriteQuestionMaxAggregateInputType
  }

  export type FavoriteQuestionGroupByOutputType = {
    id: number
    userId: number
    questionId: number
    _count: FavoriteQuestionCountAggregateOutputType | null
    _avg: FavoriteQuestionAvgAggregateOutputType | null
    _sum: FavoriteQuestionSumAggregateOutputType | null
    _min: FavoriteQuestionMinAggregateOutputType | null
    _max: FavoriteQuestionMaxAggregateOutputType | null
  }

  type GetFavoriteQuestionGroupByPayload<T extends FavoriteQuestionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FavoriteQuestionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FavoriteQuestionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FavoriteQuestionGroupByOutputType[P]>
            : GetScalarType<T[P], FavoriteQuestionGroupByOutputType[P]>
        }
      >
    >


  export type FavoriteQuestionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    questionId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    question?: boolean | InterviewQuestionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["favoriteQuestion"]>

  export type FavoriteQuestionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    questionId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    question?: boolean | InterviewQuestionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["favoriteQuestion"]>

  export type FavoriteQuestionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    questionId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    question?: boolean | InterviewQuestionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["favoriteQuestion"]>

  export type FavoriteQuestionSelectScalar = {
    id?: boolean
    userId?: boolean
    questionId?: boolean
  }

  export type FavoriteQuestionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "questionId", ExtArgs["result"]["favoriteQuestion"]>
  export type FavoriteQuestionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    question?: boolean | InterviewQuestionDefaultArgs<ExtArgs>
  }
  export type FavoriteQuestionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    question?: boolean | InterviewQuestionDefaultArgs<ExtArgs>
  }
  export type FavoriteQuestionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    question?: boolean | InterviewQuestionDefaultArgs<ExtArgs>
  }

  export type $FavoriteQuestionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FavoriteQuestion"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      question: Prisma.$InterviewQuestionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      questionId: number
    }, ExtArgs["result"]["favoriteQuestion"]>
    composites: {}
  }

  type FavoriteQuestionGetPayload<S extends boolean | null | undefined | FavoriteQuestionDefaultArgs> = $Result.GetResult<Prisma.$FavoriteQuestionPayload, S>

  type FavoriteQuestionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FavoriteQuestionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FavoriteQuestionCountAggregateInputType | true
    }

  export interface FavoriteQuestionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FavoriteQuestion'], meta: { name: 'FavoriteQuestion' } }
    /**
     * Find zero or one FavoriteQuestion that matches the filter.
     * @param {FavoriteQuestionFindUniqueArgs} args - Arguments to find a FavoriteQuestion
     * @example
     * // Get one FavoriteQuestion
     * const favoriteQuestion = await prisma.favoriteQuestion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FavoriteQuestionFindUniqueArgs>(args: SelectSubset<T, FavoriteQuestionFindUniqueArgs<ExtArgs>>): Prisma__FavoriteQuestionClient<$Result.GetResult<Prisma.$FavoriteQuestionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FavoriteQuestion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FavoriteQuestionFindUniqueOrThrowArgs} args - Arguments to find a FavoriteQuestion
     * @example
     * // Get one FavoriteQuestion
     * const favoriteQuestion = await prisma.favoriteQuestion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FavoriteQuestionFindUniqueOrThrowArgs>(args: SelectSubset<T, FavoriteQuestionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FavoriteQuestionClient<$Result.GetResult<Prisma.$FavoriteQuestionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FavoriteQuestion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FavoriteQuestionFindFirstArgs} args - Arguments to find a FavoriteQuestion
     * @example
     * // Get one FavoriteQuestion
     * const favoriteQuestion = await prisma.favoriteQuestion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FavoriteQuestionFindFirstArgs>(args?: SelectSubset<T, FavoriteQuestionFindFirstArgs<ExtArgs>>): Prisma__FavoriteQuestionClient<$Result.GetResult<Prisma.$FavoriteQuestionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FavoriteQuestion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FavoriteQuestionFindFirstOrThrowArgs} args - Arguments to find a FavoriteQuestion
     * @example
     * // Get one FavoriteQuestion
     * const favoriteQuestion = await prisma.favoriteQuestion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FavoriteQuestionFindFirstOrThrowArgs>(args?: SelectSubset<T, FavoriteQuestionFindFirstOrThrowArgs<ExtArgs>>): Prisma__FavoriteQuestionClient<$Result.GetResult<Prisma.$FavoriteQuestionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FavoriteQuestions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FavoriteQuestionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FavoriteQuestions
     * const favoriteQuestions = await prisma.favoriteQuestion.findMany()
     * 
     * // Get first 10 FavoriteQuestions
     * const favoriteQuestions = await prisma.favoriteQuestion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const favoriteQuestionWithIdOnly = await prisma.favoriteQuestion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FavoriteQuestionFindManyArgs>(args?: SelectSubset<T, FavoriteQuestionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FavoriteQuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FavoriteQuestion.
     * @param {FavoriteQuestionCreateArgs} args - Arguments to create a FavoriteQuestion.
     * @example
     * // Create one FavoriteQuestion
     * const FavoriteQuestion = await prisma.favoriteQuestion.create({
     *   data: {
     *     // ... data to create a FavoriteQuestion
     *   }
     * })
     * 
     */
    create<T extends FavoriteQuestionCreateArgs>(args: SelectSubset<T, FavoriteQuestionCreateArgs<ExtArgs>>): Prisma__FavoriteQuestionClient<$Result.GetResult<Prisma.$FavoriteQuestionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FavoriteQuestions.
     * @param {FavoriteQuestionCreateManyArgs} args - Arguments to create many FavoriteQuestions.
     * @example
     * // Create many FavoriteQuestions
     * const favoriteQuestion = await prisma.favoriteQuestion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FavoriteQuestionCreateManyArgs>(args?: SelectSubset<T, FavoriteQuestionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FavoriteQuestions and returns the data saved in the database.
     * @param {FavoriteQuestionCreateManyAndReturnArgs} args - Arguments to create many FavoriteQuestions.
     * @example
     * // Create many FavoriteQuestions
     * const favoriteQuestion = await prisma.favoriteQuestion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FavoriteQuestions and only return the `id`
     * const favoriteQuestionWithIdOnly = await prisma.favoriteQuestion.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FavoriteQuestionCreateManyAndReturnArgs>(args?: SelectSubset<T, FavoriteQuestionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FavoriteQuestionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FavoriteQuestion.
     * @param {FavoriteQuestionDeleteArgs} args - Arguments to delete one FavoriteQuestion.
     * @example
     * // Delete one FavoriteQuestion
     * const FavoriteQuestion = await prisma.favoriteQuestion.delete({
     *   where: {
     *     // ... filter to delete one FavoriteQuestion
     *   }
     * })
     * 
     */
    delete<T extends FavoriteQuestionDeleteArgs>(args: SelectSubset<T, FavoriteQuestionDeleteArgs<ExtArgs>>): Prisma__FavoriteQuestionClient<$Result.GetResult<Prisma.$FavoriteQuestionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FavoriteQuestion.
     * @param {FavoriteQuestionUpdateArgs} args - Arguments to update one FavoriteQuestion.
     * @example
     * // Update one FavoriteQuestion
     * const favoriteQuestion = await prisma.favoriteQuestion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FavoriteQuestionUpdateArgs>(args: SelectSubset<T, FavoriteQuestionUpdateArgs<ExtArgs>>): Prisma__FavoriteQuestionClient<$Result.GetResult<Prisma.$FavoriteQuestionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FavoriteQuestions.
     * @param {FavoriteQuestionDeleteManyArgs} args - Arguments to filter FavoriteQuestions to delete.
     * @example
     * // Delete a few FavoriteQuestions
     * const { count } = await prisma.favoriteQuestion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FavoriteQuestionDeleteManyArgs>(args?: SelectSubset<T, FavoriteQuestionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FavoriteQuestions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FavoriteQuestionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FavoriteQuestions
     * const favoriteQuestion = await prisma.favoriteQuestion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FavoriteQuestionUpdateManyArgs>(args: SelectSubset<T, FavoriteQuestionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FavoriteQuestions and returns the data updated in the database.
     * @param {FavoriteQuestionUpdateManyAndReturnArgs} args - Arguments to update many FavoriteQuestions.
     * @example
     * // Update many FavoriteQuestions
     * const favoriteQuestion = await prisma.favoriteQuestion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FavoriteQuestions and only return the `id`
     * const favoriteQuestionWithIdOnly = await prisma.favoriteQuestion.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FavoriteQuestionUpdateManyAndReturnArgs>(args: SelectSubset<T, FavoriteQuestionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FavoriteQuestionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FavoriteQuestion.
     * @param {FavoriteQuestionUpsertArgs} args - Arguments to update or create a FavoriteQuestion.
     * @example
     * // Update or create a FavoriteQuestion
     * const favoriteQuestion = await prisma.favoriteQuestion.upsert({
     *   create: {
     *     // ... data to create a FavoriteQuestion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FavoriteQuestion we want to update
     *   }
     * })
     */
    upsert<T extends FavoriteQuestionUpsertArgs>(args: SelectSubset<T, FavoriteQuestionUpsertArgs<ExtArgs>>): Prisma__FavoriteQuestionClient<$Result.GetResult<Prisma.$FavoriteQuestionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FavoriteQuestions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FavoriteQuestionCountArgs} args - Arguments to filter FavoriteQuestions to count.
     * @example
     * // Count the number of FavoriteQuestions
     * const count = await prisma.favoriteQuestion.count({
     *   where: {
     *     // ... the filter for the FavoriteQuestions we want to count
     *   }
     * })
    **/
    count<T extends FavoriteQuestionCountArgs>(
      args?: Subset<T, FavoriteQuestionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FavoriteQuestionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FavoriteQuestion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FavoriteQuestionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FavoriteQuestionAggregateArgs>(args: Subset<T, FavoriteQuestionAggregateArgs>): Prisma.PrismaPromise<GetFavoriteQuestionAggregateType<T>>

    /**
     * Group by FavoriteQuestion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FavoriteQuestionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FavoriteQuestionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FavoriteQuestionGroupByArgs['orderBy'] }
        : { orderBy?: FavoriteQuestionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FavoriteQuestionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFavoriteQuestionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FavoriteQuestion model
   */
  readonly fields: FavoriteQuestionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FavoriteQuestion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FavoriteQuestionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    question<T extends InterviewQuestionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InterviewQuestionDefaultArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FavoriteQuestion model
   */
  interface FavoriteQuestionFieldRefs {
    readonly id: FieldRef<"FavoriteQuestion", 'Int'>
    readonly userId: FieldRef<"FavoriteQuestion", 'Int'>
    readonly questionId: FieldRef<"FavoriteQuestion", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * FavoriteQuestion findUnique
   */
  export type FavoriteQuestionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteQuestion
     */
    select?: FavoriteQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteQuestion
     */
    omit?: FavoriteQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteQuestionInclude<ExtArgs> | null
    /**
     * Filter, which FavoriteQuestion to fetch.
     */
    where: FavoriteQuestionWhereUniqueInput
  }

  /**
   * FavoriteQuestion findUniqueOrThrow
   */
  export type FavoriteQuestionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteQuestion
     */
    select?: FavoriteQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteQuestion
     */
    omit?: FavoriteQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteQuestionInclude<ExtArgs> | null
    /**
     * Filter, which FavoriteQuestion to fetch.
     */
    where: FavoriteQuestionWhereUniqueInput
  }

  /**
   * FavoriteQuestion findFirst
   */
  export type FavoriteQuestionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteQuestion
     */
    select?: FavoriteQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteQuestion
     */
    omit?: FavoriteQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteQuestionInclude<ExtArgs> | null
    /**
     * Filter, which FavoriteQuestion to fetch.
     */
    where?: FavoriteQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FavoriteQuestions to fetch.
     */
    orderBy?: FavoriteQuestionOrderByWithRelationInput | FavoriteQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FavoriteQuestions.
     */
    cursor?: FavoriteQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FavoriteQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FavoriteQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FavoriteQuestions.
     */
    distinct?: FavoriteQuestionScalarFieldEnum | FavoriteQuestionScalarFieldEnum[]
  }

  /**
   * FavoriteQuestion findFirstOrThrow
   */
  export type FavoriteQuestionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteQuestion
     */
    select?: FavoriteQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteQuestion
     */
    omit?: FavoriteQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteQuestionInclude<ExtArgs> | null
    /**
     * Filter, which FavoriteQuestion to fetch.
     */
    where?: FavoriteQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FavoriteQuestions to fetch.
     */
    orderBy?: FavoriteQuestionOrderByWithRelationInput | FavoriteQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FavoriteQuestions.
     */
    cursor?: FavoriteQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FavoriteQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FavoriteQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FavoriteQuestions.
     */
    distinct?: FavoriteQuestionScalarFieldEnum | FavoriteQuestionScalarFieldEnum[]
  }

  /**
   * FavoriteQuestion findMany
   */
  export type FavoriteQuestionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteQuestion
     */
    select?: FavoriteQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteQuestion
     */
    omit?: FavoriteQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteQuestionInclude<ExtArgs> | null
    /**
     * Filter, which FavoriteQuestions to fetch.
     */
    where?: FavoriteQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FavoriteQuestions to fetch.
     */
    orderBy?: FavoriteQuestionOrderByWithRelationInput | FavoriteQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FavoriteQuestions.
     */
    cursor?: FavoriteQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FavoriteQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FavoriteQuestions.
     */
    skip?: number
    distinct?: FavoriteQuestionScalarFieldEnum | FavoriteQuestionScalarFieldEnum[]
  }

  /**
   * FavoriteQuestion create
   */
  export type FavoriteQuestionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteQuestion
     */
    select?: FavoriteQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteQuestion
     */
    omit?: FavoriteQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteQuestionInclude<ExtArgs> | null
    /**
     * The data needed to create a FavoriteQuestion.
     */
    data: XOR<FavoriteQuestionCreateInput, FavoriteQuestionUncheckedCreateInput>
  }

  /**
   * FavoriteQuestion createMany
   */
  export type FavoriteQuestionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FavoriteQuestions.
     */
    data: FavoriteQuestionCreateManyInput | FavoriteQuestionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FavoriteQuestion createManyAndReturn
   */
  export type FavoriteQuestionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteQuestion
     */
    select?: FavoriteQuestionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteQuestion
     */
    omit?: FavoriteQuestionOmit<ExtArgs> | null
    /**
     * The data used to create many FavoriteQuestions.
     */
    data: FavoriteQuestionCreateManyInput | FavoriteQuestionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteQuestionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FavoriteQuestion update
   */
  export type FavoriteQuestionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteQuestion
     */
    select?: FavoriteQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteQuestion
     */
    omit?: FavoriteQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteQuestionInclude<ExtArgs> | null
    /**
     * The data needed to update a FavoriteQuestion.
     */
    data: XOR<FavoriteQuestionUpdateInput, FavoriteQuestionUncheckedUpdateInput>
    /**
     * Choose, which FavoriteQuestion to update.
     */
    where: FavoriteQuestionWhereUniqueInput
  }

  /**
   * FavoriteQuestion updateMany
   */
  export type FavoriteQuestionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FavoriteQuestions.
     */
    data: XOR<FavoriteQuestionUpdateManyMutationInput, FavoriteQuestionUncheckedUpdateManyInput>
    /**
     * Filter which FavoriteQuestions to update
     */
    where?: FavoriteQuestionWhereInput
    /**
     * Limit how many FavoriteQuestions to update.
     */
    limit?: number
  }

  /**
   * FavoriteQuestion updateManyAndReturn
   */
  export type FavoriteQuestionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteQuestion
     */
    select?: FavoriteQuestionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteQuestion
     */
    omit?: FavoriteQuestionOmit<ExtArgs> | null
    /**
     * The data used to update FavoriteQuestions.
     */
    data: XOR<FavoriteQuestionUpdateManyMutationInput, FavoriteQuestionUncheckedUpdateManyInput>
    /**
     * Filter which FavoriteQuestions to update
     */
    where?: FavoriteQuestionWhereInput
    /**
     * Limit how many FavoriteQuestions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteQuestionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FavoriteQuestion upsert
   */
  export type FavoriteQuestionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteQuestion
     */
    select?: FavoriteQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteQuestion
     */
    omit?: FavoriteQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteQuestionInclude<ExtArgs> | null
    /**
     * The filter to search for the FavoriteQuestion to update in case it exists.
     */
    where: FavoriteQuestionWhereUniqueInput
    /**
     * In case the FavoriteQuestion found by the `where` argument doesn't exist, create a new FavoriteQuestion with this data.
     */
    create: XOR<FavoriteQuestionCreateInput, FavoriteQuestionUncheckedCreateInput>
    /**
     * In case the FavoriteQuestion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FavoriteQuestionUpdateInput, FavoriteQuestionUncheckedUpdateInput>
  }

  /**
   * FavoriteQuestion delete
   */
  export type FavoriteQuestionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteQuestion
     */
    select?: FavoriteQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteQuestion
     */
    omit?: FavoriteQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteQuestionInclude<ExtArgs> | null
    /**
     * Filter which FavoriteQuestion to delete.
     */
    where: FavoriteQuestionWhereUniqueInput
  }

  /**
   * FavoriteQuestion deleteMany
   */
  export type FavoriteQuestionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FavoriteQuestions to delete
     */
    where?: FavoriteQuestionWhereInput
    /**
     * Limit how many FavoriteQuestions to delete.
     */
    limit?: number
  }

  /**
   * FavoriteQuestion without action
   */
  export type FavoriteQuestionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteQuestion
     */
    select?: FavoriteQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteQuestion
     */
    omit?: FavoriteQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteQuestionInclude<ExtArgs> | null
  }


  /**
   * Model FavoriteCompany
   */

  export type AggregateFavoriteCompany = {
    _count: FavoriteCompanyCountAggregateOutputType | null
    _avg: FavoriteCompanyAvgAggregateOutputType | null
    _sum: FavoriteCompanySumAggregateOutputType | null
    _min: FavoriteCompanyMinAggregateOutputType | null
    _max: FavoriteCompanyMaxAggregateOutputType | null
  }

  export type FavoriteCompanyAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    companyId: number | null
  }

  export type FavoriteCompanySumAggregateOutputType = {
    id: number | null
    userId: number | null
    companyId: number | null
  }

  export type FavoriteCompanyMinAggregateOutputType = {
    id: number | null
    userId: number | null
    companyId: number | null
  }

  export type FavoriteCompanyMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    companyId: number | null
  }

  export type FavoriteCompanyCountAggregateOutputType = {
    id: number
    userId: number
    companyId: number
    _all: number
  }


  export type FavoriteCompanyAvgAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
  }

  export type FavoriteCompanySumAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
  }

  export type FavoriteCompanyMinAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
  }

  export type FavoriteCompanyMaxAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
  }

  export type FavoriteCompanyCountAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
    _all?: true
  }

  export type FavoriteCompanyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FavoriteCompany to aggregate.
     */
    where?: FavoriteCompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FavoriteCompanies to fetch.
     */
    orderBy?: FavoriteCompanyOrderByWithRelationInput | FavoriteCompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FavoriteCompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FavoriteCompanies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FavoriteCompanies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FavoriteCompanies
    **/
    _count?: true | FavoriteCompanyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FavoriteCompanyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FavoriteCompanySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FavoriteCompanyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FavoriteCompanyMaxAggregateInputType
  }

  export type GetFavoriteCompanyAggregateType<T extends FavoriteCompanyAggregateArgs> = {
        [P in keyof T & keyof AggregateFavoriteCompany]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFavoriteCompany[P]>
      : GetScalarType<T[P], AggregateFavoriteCompany[P]>
  }




  export type FavoriteCompanyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FavoriteCompanyWhereInput
    orderBy?: FavoriteCompanyOrderByWithAggregationInput | FavoriteCompanyOrderByWithAggregationInput[]
    by: FavoriteCompanyScalarFieldEnum[] | FavoriteCompanyScalarFieldEnum
    having?: FavoriteCompanyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FavoriteCompanyCountAggregateInputType | true
    _avg?: FavoriteCompanyAvgAggregateInputType
    _sum?: FavoriteCompanySumAggregateInputType
    _min?: FavoriteCompanyMinAggregateInputType
    _max?: FavoriteCompanyMaxAggregateInputType
  }

  export type FavoriteCompanyGroupByOutputType = {
    id: number
    userId: number
    companyId: number
    _count: FavoriteCompanyCountAggregateOutputType | null
    _avg: FavoriteCompanyAvgAggregateOutputType | null
    _sum: FavoriteCompanySumAggregateOutputType | null
    _min: FavoriteCompanyMinAggregateOutputType | null
    _max: FavoriteCompanyMaxAggregateOutputType | null
  }

  type GetFavoriteCompanyGroupByPayload<T extends FavoriteCompanyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FavoriteCompanyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FavoriteCompanyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FavoriteCompanyGroupByOutputType[P]>
            : GetScalarType<T[P], FavoriteCompanyGroupByOutputType[P]>
        }
      >
    >


  export type FavoriteCompanySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    companyId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["favoriteCompany"]>

  export type FavoriteCompanySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    companyId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["favoriteCompany"]>

  export type FavoriteCompanySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    companyId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["favoriteCompany"]>

  export type FavoriteCompanySelectScalar = {
    id?: boolean
    userId?: boolean
    companyId?: boolean
  }

  export type FavoriteCompanyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "companyId", ExtArgs["result"]["favoriteCompany"]>
  export type FavoriteCompanyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }
  export type FavoriteCompanyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }
  export type FavoriteCompanyIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }

  export type $FavoriteCompanyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FavoriteCompany"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      company: Prisma.$CompanyPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      companyId: number
    }, ExtArgs["result"]["favoriteCompany"]>
    composites: {}
  }

  type FavoriteCompanyGetPayload<S extends boolean | null | undefined | FavoriteCompanyDefaultArgs> = $Result.GetResult<Prisma.$FavoriteCompanyPayload, S>

  type FavoriteCompanyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FavoriteCompanyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FavoriteCompanyCountAggregateInputType | true
    }

  export interface FavoriteCompanyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FavoriteCompany'], meta: { name: 'FavoriteCompany' } }
    /**
     * Find zero or one FavoriteCompany that matches the filter.
     * @param {FavoriteCompanyFindUniqueArgs} args - Arguments to find a FavoriteCompany
     * @example
     * // Get one FavoriteCompany
     * const favoriteCompany = await prisma.favoriteCompany.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FavoriteCompanyFindUniqueArgs>(args: SelectSubset<T, FavoriteCompanyFindUniqueArgs<ExtArgs>>): Prisma__FavoriteCompanyClient<$Result.GetResult<Prisma.$FavoriteCompanyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FavoriteCompany that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FavoriteCompanyFindUniqueOrThrowArgs} args - Arguments to find a FavoriteCompany
     * @example
     * // Get one FavoriteCompany
     * const favoriteCompany = await prisma.favoriteCompany.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FavoriteCompanyFindUniqueOrThrowArgs>(args: SelectSubset<T, FavoriteCompanyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FavoriteCompanyClient<$Result.GetResult<Prisma.$FavoriteCompanyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FavoriteCompany that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FavoriteCompanyFindFirstArgs} args - Arguments to find a FavoriteCompany
     * @example
     * // Get one FavoriteCompany
     * const favoriteCompany = await prisma.favoriteCompany.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FavoriteCompanyFindFirstArgs>(args?: SelectSubset<T, FavoriteCompanyFindFirstArgs<ExtArgs>>): Prisma__FavoriteCompanyClient<$Result.GetResult<Prisma.$FavoriteCompanyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FavoriteCompany that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FavoriteCompanyFindFirstOrThrowArgs} args - Arguments to find a FavoriteCompany
     * @example
     * // Get one FavoriteCompany
     * const favoriteCompany = await prisma.favoriteCompany.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FavoriteCompanyFindFirstOrThrowArgs>(args?: SelectSubset<T, FavoriteCompanyFindFirstOrThrowArgs<ExtArgs>>): Prisma__FavoriteCompanyClient<$Result.GetResult<Prisma.$FavoriteCompanyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FavoriteCompanies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FavoriteCompanyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FavoriteCompanies
     * const favoriteCompanies = await prisma.favoriteCompany.findMany()
     * 
     * // Get first 10 FavoriteCompanies
     * const favoriteCompanies = await prisma.favoriteCompany.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const favoriteCompanyWithIdOnly = await prisma.favoriteCompany.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FavoriteCompanyFindManyArgs>(args?: SelectSubset<T, FavoriteCompanyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FavoriteCompanyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FavoriteCompany.
     * @param {FavoriteCompanyCreateArgs} args - Arguments to create a FavoriteCompany.
     * @example
     * // Create one FavoriteCompany
     * const FavoriteCompany = await prisma.favoriteCompany.create({
     *   data: {
     *     // ... data to create a FavoriteCompany
     *   }
     * })
     * 
     */
    create<T extends FavoriteCompanyCreateArgs>(args: SelectSubset<T, FavoriteCompanyCreateArgs<ExtArgs>>): Prisma__FavoriteCompanyClient<$Result.GetResult<Prisma.$FavoriteCompanyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FavoriteCompanies.
     * @param {FavoriteCompanyCreateManyArgs} args - Arguments to create many FavoriteCompanies.
     * @example
     * // Create many FavoriteCompanies
     * const favoriteCompany = await prisma.favoriteCompany.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FavoriteCompanyCreateManyArgs>(args?: SelectSubset<T, FavoriteCompanyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FavoriteCompanies and returns the data saved in the database.
     * @param {FavoriteCompanyCreateManyAndReturnArgs} args - Arguments to create many FavoriteCompanies.
     * @example
     * // Create many FavoriteCompanies
     * const favoriteCompany = await prisma.favoriteCompany.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FavoriteCompanies and only return the `id`
     * const favoriteCompanyWithIdOnly = await prisma.favoriteCompany.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FavoriteCompanyCreateManyAndReturnArgs>(args?: SelectSubset<T, FavoriteCompanyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FavoriteCompanyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FavoriteCompany.
     * @param {FavoriteCompanyDeleteArgs} args - Arguments to delete one FavoriteCompany.
     * @example
     * // Delete one FavoriteCompany
     * const FavoriteCompany = await prisma.favoriteCompany.delete({
     *   where: {
     *     // ... filter to delete one FavoriteCompany
     *   }
     * })
     * 
     */
    delete<T extends FavoriteCompanyDeleteArgs>(args: SelectSubset<T, FavoriteCompanyDeleteArgs<ExtArgs>>): Prisma__FavoriteCompanyClient<$Result.GetResult<Prisma.$FavoriteCompanyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FavoriteCompany.
     * @param {FavoriteCompanyUpdateArgs} args - Arguments to update one FavoriteCompany.
     * @example
     * // Update one FavoriteCompany
     * const favoriteCompany = await prisma.favoriteCompany.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FavoriteCompanyUpdateArgs>(args: SelectSubset<T, FavoriteCompanyUpdateArgs<ExtArgs>>): Prisma__FavoriteCompanyClient<$Result.GetResult<Prisma.$FavoriteCompanyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FavoriteCompanies.
     * @param {FavoriteCompanyDeleteManyArgs} args - Arguments to filter FavoriteCompanies to delete.
     * @example
     * // Delete a few FavoriteCompanies
     * const { count } = await prisma.favoriteCompany.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FavoriteCompanyDeleteManyArgs>(args?: SelectSubset<T, FavoriteCompanyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FavoriteCompanies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FavoriteCompanyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FavoriteCompanies
     * const favoriteCompany = await prisma.favoriteCompany.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FavoriteCompanyUpdateManyArgs>(args: SelectSubset<T, FavoriteCompanyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FavoriteCompanies and returns the data updated in the database.
     * @param {FavoriteCompanyUpdateManyAndReturnArgs} args - Arguments to update many FavoriteCompanies.
     * @example
     * // Update many FavoriteCompanies
     * const favoriteCompany = await prisma.favoriteCompany.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FavoriteCompanies and only return the `id`
     * const favoriteCompanyWithIdOnly = await prisma.favoriteCompany.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FavoriteCompanyUpdateManyAndReturnArgs>(args: SelectSubset<T, FavoriteCompanyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FavoriteCompanyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FavoriteCompany.
     * @param {FavoriteCompanyUpsertArgs} args - Arguments to update or create a FavoriteCompany.
     * @example
     * // Update or create a FavoriteCompany
     * const favoriteCompany = await prisma.favoriteCompany.upsert({
     *   create: {
     *     // ... data to create a FavoriteCompany
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FavoriteCompany we want to update
     *   }
     * })
     */
    upsert<T extends FavoriteCompanyUpsertArgs>(args: SelectSubset<T, FavoriteCompanyUpsertArgs<ExtArgs>>): Prisma__FavoriteCompanyClient<$Result.GetResult<Prisma.$FavoriteCompanyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FavoriteCompanies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FavoriteCompanyCountArgs} args - Arguments to filter FavoriteCompanies to count.
     * @example
     * // Count the number of FavoriteCompanies
     * const count = await prisma.favoriteCompany.count({
     *   where: {
     *     // ... the filter for the FavoriteCompanies we want to count
     *   }
     * })
    **/
    count<T extends FavoriteCompanyCountArgs>(
      args?: Subset<T, FavoriteCompanyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FavoriteCompanyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FavoriteCompany.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FavoriteCompanyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FavoriteCompanyAggregateArgs>(args: Subset<T, FavoriteCompanyAggregateArgs>): Prisma.PrismaPromise<GetFavoriteCompanyAggregateType<T>>

    /**
     * Group by FavoriteCompany.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FavoriteCompanyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FavoriteCompanyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FavoriteCompanyGroupByArgs['orderBy'] }
        : { orderBy?: FavoriteCompanyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FavoriteCompanyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFavoriteCompanyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FavoriteCompany model
   */
  readonly fields: FavoriteCompanyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FavoriteCompany.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FavoriteCompanyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    company<T extends CompanyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CompanyDefaultArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FavoriteCompany model
   */
  interface FavoriteCompanyFieldRefs {
    readonly id: FieldRef<"FavoriteCompany", 'Int'>
    readonly userId: FieldRef<"FavoriteCompany", 'Int'>
    readonly companyId: FieldRef<"FavoriteCompany", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * FavoriteCompany findUnique
   */
  export type FavoriteCompanyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteCompany
     */
    select?: FavoriteCompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteCompany
     */
    omit?: FavoriteCompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteCompanyInclude<ExtArgs> | null
    /**
     * Filter, which FavoriteCompany to fetch.
     */
    where: FavoriteCompanyWhereUniqueInput
  }

  /**
   * FavoriteCompany findUniqueOrThrow
   */
  export type FavoriteCompanyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteCompany
     */
    select?: FavoriteCompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteCompany
     */
    omit?: FavoriteCompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteCompanyInclude<ExtArgs> | null
    /**
     * Filter, which FavoriteCompany to fetch.
     */
    where: FavoriteCompanyWhereUniqueInput
  }

  /**
   * FavoriteCompany findFirst
   */
  export type FavoriteCompanyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteCompany
     */
    select?: FavoriteCompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteCompany
     */
    omit?: FavoriteCompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteCompanyInclude<ExtArgs> | null
    /**
     * Filter, which FavoriteCompany to fetch.
     */
    where?: FavoriteCompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FavoriteCompanies to fetch.
     */
    orderBy?: FavoriteCompanyOrderByWithRelationInput | FavoriteCompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FavoriteCompanies.
     */
    cursor?: FavoriteCompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FavoriteCompanies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FavoriteCompanies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FavoriteCompanies.
     */
    distinct?: FavoriteCompanyScalarFieldEnum | FavoriteCompanyScalarFieldEnum[]
  }

  /**
   * FavoriteCompany findFirstOrThrow
   */
  export type FavoriteCompanyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteCompany
     */
    select?: FavoriteCompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteCompany
     */
    omit?: FavoriteCompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteCompanyInclude<ExtArgs> | null
    /**
     * Filter, which FavoriteCompany to fetch.
     */
    where?: FavoriteCompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FavoriteCompanies to fetch.
     */
    orderBy?: FavoriteCompanyOrderByWithRelationInput | FavoriteCompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FavoriteCompanies.
     */
    cursor?: FavoriteCompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FavoriteCompanies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FavoriteCompanies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FavoriteCompanies.
     */
    distinct?: FavoriteCompanyScalarFieldEnum | FavoriteCompanyScalarFieldEnum[]
  }

  /**
   * FavoriteCompany findMany
   */
  export type FavoriteCompanyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteCompany
     */
    select?: FavoriteCompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteCompany
     */
    omit?: FavoriteCompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteCompanyInclude<ExtArgs> | null
    /**
     * Filter, which FavoriteCompanies to fetch.
     */
    where?: FavoriteCompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FavoriteCompanies to fetch.
     */
    orderBy?: FavoriteCompanyOrderByWithRelationInput | FavoriteCompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FavoriteCompanies.
     */
    cursor?: FavoriteCompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FavoriteCompanies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FavoriteCompanies.
     */
    skip?: number
    distinct?: FavoriteCompanyScalarFieldEnum | FavoriteCompanyScalarFieldEnum[]
  }

  /**
   * FavoriteCompany create
   */
  export type FavoriteCompanyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteCompany
     */
    select?: FavoriteCompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteCompany
     */
    omit?: FavoriteCompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteCompanyInclude<ExtArgs> | null
    /**
     * The data needed to create a FavoriteCompany.
     */
    data: XOR<FavoriteCompanyCreateInput, FavoriteCompanyUncheckedCreateInput>
  }

  /**
   * FavoriteCompany createMany
   */
  export type FavoriteCompanyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FavoriteCompanies.
     */
    data: FavoriteCompanyCreateManyInput | FavoriteCompanyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FavoriteCompany createManyAndReturn
   */
  export type FavoriteCompanyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteCompany
     */
    select?: FavoriteCompanySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteCompany
     */
    omit?: FavoriteCompanyOmit<ExtArgs> | null
    /**
     * The data used to create many FavoriteCompanies.
     */
    data: FavoriteCompanyCreateManyInput | FavoriteCompanyCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteCompanyIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FavoriteCompany update
   */
  export type FavoriteCompanyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteCompany
     */
    select?: FavoriteCompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteCompany
     */
    omit?: FavoriteCompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteCompanyInclude<ExtArgs> | null
    /**
     * The data needed to update a FavoriteCompany.
     */
    data: XOR<FavoriteCompanyUpdateInput, FavoriteCompanyUncheckedUpdateInput>
    /**
     * Choose, which FavoriteCompany to update.
     */
    where: FavoriteCompanyWhereUniqueInput
  }

  /**
   * FavoriteCompany updateMany
   */
  export type FavoriteCompanyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FavoriteCompanies.
     */
    data: XOR<FavoriteCompanyUpdateManyMutationInput, FavoriteCompanyUncheckedUpdateManyInput>
    /**
     * Filter which FavoriteCompanies to update
     */
    where?: FavoriteCompanyWhereInput
    /**
     * Limit how many FavoriteCompanies to update.
     */
    limit?: number
  }

  /**
   * FavoriteCompany updateManyAndReturn
   */
  export type FavoriteCompanyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteCompany
     */
    select?: FavoriteCompanySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteCompany
     */
    omit?: FavoriteCompanyOmit<ExtArgs> | null
    /**
     * The data used to update FavoriteCompanies.
     */
    data: XOR<FavoriteCompanyUpdateManyMutationInput, FavoriteCompanyUncheckedUpdateManyInput>
    /**
     * Filter which FavoriteCompanies to update
     */
    where?: FavoriteCompanyWhereInput
    /**
     * Limit how many FavoriteCompanies to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteCompanyIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FavoriteCompany upsert
   */
  export type FavoriteCompanyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteCompany
     */
    select?: FavoriteCompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteCompany
     */
    omit?: FavoriteCompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteCompanyInclude<ExtArgs> | null
    /**
     * The filter to search for the FavoriteCompany to update in case it exists.
     */
    where: FavoriteCompanyWhereUniqueInput
    /**
     * In case the FavoriteCompany found by the `where` argument doesn't exist, create a new FavoriteCompany with this data.
     */
    create: XOR<FavoriteCompanyCreateInput, FavoriteCompanyUncheckedCreateInput>
    /**
     * In case the FavoriteCompany was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FavoriteCompanyUpdateInput, FavoriteCompanyUncheckedUpdateInput>
  }

  /**
   * FavoriteCompany delete
   */
  export type FavoriteCompanyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteCompany
     */
    select?: FavoriteCompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteCompany
     */
    omit?: FavoriteCompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteCompanyInclude<ExtArgs> | null
    /**
     * Filter which FavoriteCompany to delete.
     */
    where: FavoriteCompanyWhereUniqueInput
  }

  /**
   * FavoriteCompany deleteMany
   */
  export type FavoriteCompanyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FavoriteCompanies to delete
     */
    where?: FavoriteCompanyWhereInput
    /**
     * Limit how many FavoriteCompanies to delete.
     */
    limit?: number
  }

  /**
   * FavoriteCompany without action
   */
  export type FavoriteCompanyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FavoriteCompany
     */
    select?: FavoriteCompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FavoriteCompany
     */
    omit?: FavoriteCompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FavoriteCompanyInclude<ExtArgs> | null
  }


  /**
   * Model UserContributedQuestion
   */

  export type AggregateUserContributedQuestion = {
    _count: UserContributedQuestionCountAggregateOutputType | null
    _avg: UserContributedQuestionAvgAggregateOutputType | null
    _sum: UserContributedQuestionSumAggregateOutputType | null
    _min: UserContributedQuestionMinAggregateOutputType | null
    _max: UserContributedQuestionMaxAggregateOutputType | null
  }

  export type UserContributedQuestionAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    companyId: number | null
  }

  export type UserContributedQuestionSumAggregateOutputType = {
    id: number | null
    userId: number | null
    companyId: number | null
  }

  export type UserContributedQuestionMinAggregateOutputType = {
    id: number | null
    userId: number | null
    companyId: number | null
    questionText: string | null
    questionType: string | null
    difficulty: string | null
    role: string | null
    interviewDate: string | null
    experienceNotes: string | null
    isApproved: boolean | null
    createdAt: Date | null
  }

  export type UserContributedQuestionMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    companyId: number | null
    questionText: string | null
    questionType: string | null
    difficulty: string | null
    role: string | null
    interviewDate: string | null
    experienceNotes: string | null
    isApproved: boolean | null
    createdAt: Date | null
  }

  export type UserContributedQuestionCountAggregateOutputType = {
    id: number
    userId: number
    companyId: number
    questionText: number
    questionType: number
    difficulty: number
    role: number
    interviewDate: number
    experienceNotes: number
    isApproved: number
    createdAt: number
    _all: number
  }


  export type UserContributedQuestionAvgAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
  }

  export type UserContributedQuestionSumAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
  }

  export type UserContributedQuestionMinAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
    questionText?: true
    questionType?: true
    difficulty?: true
    role?: true
    interviewDate?: true
    experienceNotes?: true
    isApproved?: true
    createdAt?: true
  }

  export type UserContributedQuestionMaxAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
    questionText?: true
    questionType?: true
    difficulty?: true
    role?: true
    interviewDate?: true
    experienceNotes?: true
    isApproved?: true
    createdAt?: true
  }

  export type UserContributedQuestionCountAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
    questionText?: true
    questionType?: true
    difficulty?: true
    role?: true
    interviewDate?: true
    experienceNotes?: true
    isApproved?: true
    createdAt?: true
    _all?: true
  }

  export type UserContributedQuestionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserContributedQuestion to aggregate.
     */
    where?: UserContributedQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserContributedQuestions to fetch.
     */
    orderBy?: UserContributedQuestionOrderByWithRelationInput | UserContributedQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserContributedQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserContributedQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserContributedQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned UserContributedQuestions
    **/
    _count?: true | UserContributedQuestionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserContributedQuestionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserContributedQuestionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserContributedQuestionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserContributedQuestionMaxAggregateInputType
  }

  export type GetUserContributedQuestionAggregateType<T extends UserContributedQuestionAggregateArgs> = {
        [P in keyof T & keyof AggregateUserContributedQuestion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUserContributedQuestion[P]>
      : GetScalarType<T[P], AggregateUserContributedQuestion[P]>
  }




  export type UserContributedQuestionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserContributedQuestionWhereInput
    orderBy?: UserContributedQuestionOrderByWithAggregationInput | UserContributedQuestionOrderByWithAggregationInput[]
    by: UserContributedQuestionScalarFieldEnum[] | UserContributedQuestionScalarFieldEnum
    having?: UserContributedQuestionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserContributedQuestionCountAggregateInputType | true
    _avg?: UserContributedQuestionAvgAggregateInputType
    _sum?: UserContributedQuestionSumAggregateInputType
    _min?: UserContributedQuestionMinAggregateInputType
    _max?: UserContributedQuestionMaxAggregateInputType
  }

  export type UserContributedQuestionGroupByOutputType = {
    id: number
    userId: number
    companyId: number
    questionText: string
    questionType: string
    difficulty: string
    role: string | null
    interviewDate: string | null
    experienceNotes: string | null
    isApproved: boolean
    createdAt: Date
    _count: UserContributedQuestionCountAggregateOutputType | null
    _avg: UserContributedQuestionAvgAggregateOutputType | null
    _sum: UserContributedQuestionSumAggregateOutputType | null
    _min: UserContributedQuestionMinAggregateOutputType | null
    _max: UserContributedQuestionMaxAggregateOutputType | null
  }

  type GetUserContributedQuestionGroupByPayload<T extends UserContributedQuestionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserContributedQuestionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserContributedQuestionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserContributedQuestionGroupByOutputType[P]>
            : GetScalarType<T[P], UserContributedQuestionGroupByOutputType[P]>
        }
      >
    >


  export type UserContributedQuestionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    companyId?: boolean
    questionText?: boolean
    questionType?: boolean
    difficulty?: boolean
    role?: boolean
    interviewDate?: boolean
    experienceNotes?: boolean
    isApproved?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["userContributedQuestion"]>

  export type UserContributedQuestionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    companyId?: boolean
    questionText?: boolean
    questionType?: boolean
    difficulty?: boolean
    role?: boolean
    interviewDate?: boolean
    experienceNotes?: boolean
    isApproved?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["userContributedQuestion"]>

  export type UserContributedQuestionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    companyId?: boolean
    questionText?: boolean
    questionType?: boolean
    difficulty?: boolean
    role?: boolean
    interviewDate?: boolean
    experienceNotes?: boolean
    isApproved?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["userContributedQuestion"]>

  export type UserContributedQuestionSelectScalar = {
    id?: boolean
    userId?: boolean
    companyId?: boolean
    questionText?: boolean
    questionType?: boolean
    difficulty?: boolean
    role?: boolean
    interviewDate?: boolean
    experienceNotes?: boolean
    isApproved?: boolean
    createdAt?: boolean
  }

  export type UserContributedQuestionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "companyId" | "questionText" | "questionType" | "difficulty" | "role" | "interviewDate" | "experienceNotes" | "isApproved" | "createdAt", ExtArgs["result"]["userContributedQuestion"]>
  export type UserContributedQuestionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }
  export type UserContributedQuestionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }
  export type UserContributedQuestionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }

  export type $UserContributedQuestionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "UserContributedQuestion"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      company: Prisma.$CompanyPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      companyId: number
      questionText: string
      questionType: string
      difficulty: string
      role: string | null
      interviewDate: string | null
      experienceNotes: string | null
      isApproved: boolean
      createdAt: Date
    }, ExtArgs["result"]["userContributedQuestion"]>
    composites: {}
  }

  type UserContributedQuestionGetPayload<S extends boolean | null | undefined | UserContributedQuestionDefaultArgs> = $Result.GetResult<Prisma.$UserContributedQuestionPayload, S>

  type UserContributedQuestionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserContributedQuestionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserContributedQuestionCountAggregateInputType | true
    }

  export interface UserContributedQuestionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['UserContributedQuestion'], meta: { name: 'UserContributedQuestion' } }
    /**
     * Find zero or one UserContributedQuestion that matches the filter.
     * @param {UserContributedQuestionFindUniqueArgs} args - Arguments to find a UserContributedQuestion
     * @example
     * // Get one UserContributedQuestion
     * const userContributedQuestion = await prisma.userContributedQuestion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserContributedQuestionFindUniqueArgs>(args: SelectSubset<T, UserContributedQuestionFindUniqueArgs<ExtArgs>>): Prisma__UserContributedQuestionClient<$Result.GetResult<Prisma.$UserContributedQuestionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one UserContributedQuestion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserContributedQuestionFindUniqueOrThrowArgs} args - Arguments to find a UserContributedQuestion
     * @example
     * // Get one UserContributedQuestion
     * const userContributedQuestion = await prisma.userContributedQuestion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserContributedQuestionFindUniqueOrThrowArgs>(args: SelectSubset<T, UserContributedQuestionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserContributedQuestionClient<$Result.GetResult<Prisma.$UserContributedQuestionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UserContributedQuestion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserContributedQuestionFindFirstArgs} args - Arguments to find a UserContributedQuestion
     * @example
     * // Get one UserContributedQuestion
     * const userContributedQuestion = await prisma.userContributedQuestion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserContributedQuestionFindFirstArgs>(args?: SelectSubset<T, UserContributedQuestionFindFirstArgs<ExtArgs>>): Prisma__UserContributedQuestionClient<$Result.GetResult<Prisma.$UserContributedQuestionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UserContributedQuestion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserContributedQuestionFindFirstOrThrowArgs} args - Arguments to find a UserContributedQuestion
     * @example
     * // Get one UserContributedQuestion
     * const userContributedQuestion = await prisma.userContributedQuestion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserContributedQuestionFindFirstOrThrowArgs>(args?: SelectSubset<T, UserContributedQuestionFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserContributedQuestionClient<$Result.GetResult<Prisma.$UserContributedQuestionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more UserContributedQuestions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserContributedQuestionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all UserContributedQuestions
     * const userContributedQuestions = await prisma.userContributedQuestion.findMany()
     * 
     * // Get first 10 UserContributedQuestions
     * const userContributedQuestions = await prisma.userContributedQuestion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userContributedQuestionWithIdOnly = await prisma.userContributedQuestion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserContributedQuestionFindManyArgs>(args?: SelectSubset<T, UserContributedQuestionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserContributedQuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a UserContributedQuestion.
     * @param {UserContributedQuestionCreateArgs} args - Arguments to create a UserContributedQuestion.
     * @example
     * // Create one UserContributedQuestion
     * const UserContributedQuestion = await prisma.userContributedQuestion.create({
     *   data: {
     *     // ... data to create a UserContributedQuestion
     *   }
     * })
     * 
     */
    create<T extends UserContributedQuestionCreateArgs>(args: SelectSubset<T, UserContributedQuestionCreateArgs<ExtArgs>>): Prisma__UserContributedQuestionClient<$Result.GetResult<Prisma.$UserContributedQuestionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many UserContributedQuestions.
     * @param {UserContributedQuestionCreateManyArgs} args - Arguments to create many UserContributedQuestions.
     * @example
     * // Create many UserContributedQuestions
     * const userContributedQuestion = await prisma.userContributedQuestion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserContributedQuestionCreateManyArgs>(args?: SelectSubset<T, UserContributedQuestionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many UserContributedQuestions and returns the data saved in the database.
     * @param {UserContributedQuestionCreateManyAndReturnArgs} args - Arguments to create many UserContributedQuestions.
     * @example
     * // Create many UserContributedQuestions
     * const userContributedQuestion = await prisma.userContributedQuestion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many UserContributedQuestions and only return the `id`
     * const userContributedQuestionWithIdOnly = await prisma.userContributedQuestion.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserContributedQuestionCreateManyAndReturnArgs>(args?: SelectSubset<T, UserContributedQuestionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserContributedQuestionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a UserContributedQuestion.
     * @param {UserContributedQuestionDeleteArgs} args - Arguments to delete one UserContributedQuestion.
     * @example
     * // Delete one UserContributedQuestion
     * const UserContributedQuestion = await prisma.userContributedQuestion.delete({
     *   where: {
     *     // ... filter to delete one UserContributedQuestion
     *   }
     * })
     * 
     */
    delete<T extends UserContributedQuestionDeleteArgs>(args: SelectSubset<T, UserContributedQuestionDeleteArgs<ExtArgs>>): Prisma__UserContributedQuestionClient<$Result.GetResult<Prisma.$UserContributedQuestionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one UserContributedQuestion.
     * @param {UserContributedQuestionUpdateArgs} args - Arguments to update one UserContributedQuestion.
     * @example
     * // Update one UserContributedQuestion
     * const userContributedQuestion = await prisma.userContributedQuestion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserContributedQuestionUpdateArgs>(args: SelectSubset<T, UserContributedQuestionUpdateArgs<ExtArgs>>): Prisma__UserContributedQuestionClient<$Result.GetResult<Prisma.$UserContributedQuestionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more UserContributedQuestions.
     * @param {UserContributedQuestionDeleteManyArgs} args - Arguments to filter UserContributedQuestions to delete.
     * @example
     * // Delete a few UserContributedQuestions
     * const { count } = await prisma.userContributedQuestion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserContributedQuestionDeleteManyArgs>(args?: SelectSubset<T, UserContributedQuestionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UserContributedQuestions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserContributedQuestionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many UserContributedQuestions
     * const userContributedQuestion = await prisma.userContributedQuestion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserContributedQuestionUpdateManyArgs>(args: SelectSubset<T, UserContributedQuestionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UserContributedQuestions and returns the data updated in the database.
     * @param {UserContributedQuestionUpdateManyAndReturnArgs} args - Arguments to update many UserContributedQuestions.
     * @example
     * // Update many UserContributedQuestions
     * const userContributedQuestion = await prisma.userContributedQuestion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more UserContributedQuestions and only return the `id`
     * const userContributedQuestionWithIdOnly = await prisma.userContributedQuestion.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserContributedQuestionUpdateManyAndReturnArgs>(args: SelectSubset<T, UserContributedQuestionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserContributedQuestionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one UserContributedQuestion.
     * @param {UserContributedQuestionUpsertArgs} args - Arguments to update or create a UserContributedQuestion.
     * @example
     * // Update or create a UserContributedQuestion
     * const userContributedQuestion = await prisma.userContributedQuestion.upsert({
     *   create: {
     *     // ... data to create a UserContributedQuestion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the UserContributedQuestion we want to update
     *   }
     * })
     */
    upsert<T extends UserContributedQuestionUpsertArgs>(args: SelectSubset<T, UserContributedQuestionUpsertArgs<ExtArgs>>): Prisma__UserContributedQuestionClient<$Result.GetResult<Prisma.$UserContributedQuestionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of UserContributedQuestions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserContributedQuestionCountArgs} args - Arguments to filter UserContributedQuestions to count.
     * @example
     * // Count the number of UserContributedQuestions
     * const count = await prisma.userContributedQuestion.count({
     *   where: {
     *     // ... the filter for the UserContributedQuestions we want to count
     *   }
     * })
    **/
    count<T extends UserContributedQuestionCountArgs>(
      args?: Subset<T, UserContributedQuestionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserContributedQuestionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a UserContributedQuestion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserContributedQuestionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserContributedQuestionAggregateArgs>(args: Subset<T, UserContributedQuestionAggregateArgs>): Prisma.PrismaPromise<GetUserContributedQuestionAggregateType<T>>

    /**
     * Group by UserContributedQuestion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserContributedQuestionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserContributedQuestionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserContributedQuestionGroupByArgs['orderBy'] }
        : { orderBy?: UserContributedQuestionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserContributedQuestionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserContributedQuestionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the UserContributedQuestion model
   */
  readonly fields: UserContributedQuestionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for UserContributedQuestion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserContributedQuestionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    company<T extends CompanyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CompanyDefaultArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the UserContributedQuestion model
   */
  interface UserContributedQuestionFieldRefs {
    readonly id: FieldRef<"UserContributedQuestion", 'Int'>
    readonly userId: FieldRef<"UserContributedQuestion", 'Int'>
    readonly companyId: FieldRef<"UserContributedQuestion", 'Int'>
    readonly questionText: FieldRef<"UserContributedQuestion", 'String'>
    readonly questionType: FieldRef<"UserContributedQuestion", 'String'>
    readonly difficulty: FieldRef<"UserContributedQuestion", 'String'>
    readonly role: FieldRef<"UserContributedQuestion", 'String'>
    readonly interviewDate: FieldRef<"UserContributedQuestion", 'String'>
    readonly experienceNotes: FieldRef<"UserContributedQuestion", 'String'>
    readonly isApproved: FieldRef<"UserContributedQuestion", 'Boolean'>
    readonly createdAt: FieldRef<"UserContributedQuestion", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * UserContributedQuestion findUnique
   */
  export type UserContributedQuestionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserContributedQuestion
     */
    select?: UserContributedQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserContributedQuestion
     */
    omit?: UserContributedQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserContributedQuestionInclude<ExtArgs> | null
    /**
     * Filter, which UserContributedQuestion to fetch.
     */
    where: UserContributedQuestionWhereUniqueInput
  }

  /**
   * UserContributedQuestion findUniqueOrThrow
   */
  export type UserContributedQuestionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserContributedQuestion
     */
    select?: UserContributedQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserContributedQuestion
     */
    omit?: UserContributedQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserContributedQuestionInclude<ExtArgs> | null
    /**
     * Filter, which UserContributedQuestion to fetch.
     */
    where: UserContributedQuestionWhereUniqueInput
  }

  /**
   * UserContributedQuestion findFirst
   */
  export type UserContributedQuestionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserContributedQuestion
     */
    select?: UserContributedQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserContributedQuestion
     */
    omit?: UserContributedQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserContributedQuestionInclude<ExtArgs> | null
    /**
     * Filter, which UserContributedQuestion to fetch.
     */
    where?: UserContributedQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserContributedQuestions to fetch.
     */
    orderBy?: UserContributedQuestionOrderByWithRelationInput | UserContributedQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserContributedQuestions.
     */
    cursor?: UserContributedQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserContributedQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserContributedQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserContributedQuestions.
     */
    distinct?: UserContributedQuestionScalarFieldEnum | UserContributedQuestionScalarFieldEnum[]
  }

  /**
   * UserContributedQuestion findFirstOrThrow
   */
  export type UserContributedQuestionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserContributedQuestion
     */
    select?: UserContributedQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserContributedQuestion
     */
    omit?: UserContributedQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserContributedQuestionInclude<ExtArgs> | null
    /**
     * Filter, which UserContributedQuestion to fetch.
     */
    where?: UserContributedQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserContributedQuestions to fetch.
     */
    orderBy?: UserContributedQuestionOrderByWithRelationInput | UserContributedQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserContributedQuestions.
     */
    cursor?: UserContributedQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserContributedQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserContributedQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserContributedQuestions.
     */
    distinct?: UserContributedQuestionScalarFieldEnum | UserContributedQuestionScalarFieldEnum[]
  }

  /**
   * UserContributedQuestion findMany
   */
  export type UserContributedQuestionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserContributedQuestion
     */
    select?: UserContributedQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserContributedQuestion
     */
    omit?: UserContributedQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserContributedQuestionInclude<ExtArgs> | null
    /**
     * Filter, which UserContributedQuestions to fetch.
     */
    where?: UserContributedQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserContributedQuestions to fetch.
     */
    orderBy?: UserContributedQuestionOrderByWithRelationInput | UserContributedQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing UserContributedQuestions.
     */
    cursor?: UserContributedQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserContributedQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserContributedQuestions.
     */
    skip?: number
    distinct?: UserContributedQuestionScalarFieldEnum | UserContributedQuestionScalarFieldEnum[]
  }

  /**
   * UserContributedQuestion create
   */
  export type UserContributedQuestionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserContributedQuestion
     */
    select?: UserContributedQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserContributedQuestion
     */
    omit?: UserContributedQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserContributedQuestionInclude<ExtArgs> | null
    /**
     * The data needed to create a UserContributedQuestion.
     */
    data: XOR<UserContributedQuestionCreateInput, UserContributedQuestionUncheckedCreateInput>
  }

  /**
   * UserContributedQuestion createMany
   */
  export type UserContributedQuestionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many UserContributedQuestions.
     */
    data: UserContributedQuestionCreateManyInput | UserContributedQuestionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UserContributedQuestion createManyAndReturn
   */
  export type UserContributedQuestionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserContributedQuestion
     */
    select?: UserContributedQuestionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UserContributedQuestion
     */
    omit?: UserContributedQuestionOmit<ExtArgs> | null
    /**
     * The data used to create many UserContributedQuestions.
     */
    data: UserContributedQuestionCreateManyInput | UserContributedQuestionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserContributedQuestionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * UserContributedQuestion update
   */
  export type UserContributedQuestionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserContributedQuestion
     */
    select?: UserContributedQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserContributedQuestion
     */
    omit?: UserContributedQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserContributedQuestionInclude<ExtArgs> | null
    /**
     * The data needed to update a UserContributedQuestion.
     */
    data: XOR<UserContributedQuestionUpdateInput, UserContributedQuestionUncheckedUpdateInput>
    /**
     * Choose, which UserContributedQuestion to update.
     */
    where: UserContributedQuestionWhereUniqueInput
  }

  /**
   * UserContributedQuestion updateMany
   */
  export type UserContributedQuestionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update UserContributedQuestions.
     */
    data: XOR<UserContributedQuestionUpdateManyMutationInput, UserContributedQuestionUncheckedUpdateManyInput>
    /**
     * Filter which UserContributedQuestions to update
     */
    where?: UserContributedQuestionWhereInput
    /**
     * Limit how many UserContributedQuestions to update.
     */
    limit?: number
  }

  /**
   * UserContributedQuestion updateManyAndReturn
   */
  export type UserContributedQuestionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserContributedQuestion
     */
    select?: UserContributedQuestionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UserContributedQuestion
     */
    omit?: UserContributedQuestionOmit<ExtArgs> | null
    /**
     * The data used to update UserContributedQuestions.
     */
    data: XOR<UserContributedQuestionUpdateManyMutationInput, UserContributedQuestionUncheckedUpdateManyInput>
    /**
     * Filter which UserContributedQuestions to update
     */
    where?: UserContributedQuestionWhereInput
    /**
     * Limit how many UserContributedQuestions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserContributedQuestionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * UserContributedQuestion upsert
   */
  export type UserContributedQuestionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserContributedQuestion
     */
    select?: UserContributedQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserContributedQuestion
     */
    omit?: UserContributedQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserContributedQuestionInclude<ExtArgs> | null
    /**
     * The filter to search for the UserContributedQuestion to update in case it exists.
     */
    where: UserContributedQuestionWhereUniqueInput
    /**
     * In case the UserContributedQuestion found by the `where` argument doesn't exist, create a new UserContributedQuestion with this data.
     */
    create: XOR<UserContributedQuestionCreateInput, UserContributedQuestionUncheckedCreateInput>
    /**
     * In case the UserContributedQuestion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserContributedQuestionUpdateInput, UserContributedQuestionUncheckedUpdateInput>
  }

  /**
   * UserContributedQuestion delete
   */
  export type UserContributedQuestionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserContributedQuestion
     */
    select?: UserContributedQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserContributedQuestion
     */
    omit?: UserContributedQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserContributedQuestionInclude<ExtArgs> | null
    /**
     * Filter which UserContributedQuestion to delete.
     */
    where: UserContributedQuestionWhereUniqueInput
  }

  /**
   * UserContributedQuestion deleteMany
   */
  export type UserContributedQuestionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserContributedQuestions to delete
     */
    where?: UserContributedQuestionWhereInput
    /**
     * Limit how many UserContributedQuestions to delete.
     */
    limit?: number
  }

  /**
   * UserContributedQuestion without action
   */
  export type UserContributedQuestionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserContributedQuestion
     */
    select?: UserContributedQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserContributedQuestion
     */
    omit?: UserContributedQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserContributedQuestionInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    username: 'username',
    email: 'email',
    passwordHash: 'passwordHash',
    createdAt: 'createdAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const CompanyScalarFieldEnum: {
    id: 'id',
    name: 'name',
    slug: 'slug',
    description: 'description',
    location: 'location',
    industry: 'industry'
  };

  export type CompanyScalarFieldEnum = (typeof CompanyScalarFieldEnum)[keyof typeof CompanyScalarFieldEnum]


  export const InterviewQuestionScalarFieldEnum: {
    id: 'id',
    companyId: 'companyId',
    questionText: 'questionText',
    questionType: 'questionType',
    difficulty: 'difficulty',
    role: 'role',
    interviewDate: 'interviewDate'
  };

  export type InterviewQuestionScalarFieldEnum = (typeof InterviewQuestionScalarFieldEnum)[keyof typeof InterviewQuestionScalarFieldEnum]


  export const FavoriteQuestionScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    questionId: 'questionId'
  };

  export type FavoriteQuestionScalarFieldEnum = (typeof FavoriteQuestionScalarFieldEnum)[keyof typeof FavoriteQuestionScalarFieldEnum]


  export const FavoriteCompanyScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    companyId: 'companyId'
  };

  export type FavoriteCompanyScalarFieldEnum = (typeof FavoriteCompanyScalarFieldEnum)[keyof typeof FavoriteCompanyScalarFieldEnum]


  export const UserContributedQuestionScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    companyId: 'companyId',
    questionText: 'questionText',
    questionType: 'questionType',
    difficulty: 'difficulty',
    role: 'role',
    interviewDate: 'interviewDate',
    experienceNotes: 'experienceNotes',
    isApproved: 'isApproved',
    createdAt: 'createdAt'
  };

  export type UserContributedQuestionScalarFieldEnum = (typeof UserContributedQuestionScalarFieldEnum)[keyof typeof UserContributedQuestionScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    username?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    passwordHash?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    favoriteQuestions?: FavoriteQuestionListRelationFilter
    favoriteCompanies?: FavoriteCompanyListRelationFilter
    contributions?: UserContributedQuestionListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    username?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    favoriteQuestions?: FavoriteQuestionOrderByRelationAggregateInput
    favoriteCompanies?: FavoriteCompanyOrderByRelationAggregateInput
    contributions?: UserContributedQuestionOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    username?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    passwordHash?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    favoriteQuestions?: FavoriteQuestionListRelationFilter
    favoriteCompanies?: FavoriteCompanyListRelationFilter
    contributions?: UserContributedQuestionListRelationFilter
  }, "id" | "username" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    username?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    username?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    passwordHash?: StringNullableWithAggregatesFilter<"User"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type CompanyWhereInput = {
    AND?: CompanyWhereInput | CompanyWhereInput[]
    OR?: CompanyWhereInput[]
    NOT?: CompanyWhereInput | CompanyWhereInput[]
    id?: IntFilter<"Company"> | number
    name?: StringFilter<"Company"> | string
    slug?: StringFilter<"Company"> | string
    description?: StringNullableFilter<"Company"> | string | null
    location?: StringNullableFilter<"Company"> | string | null
    industry?: StringNullableFilter<"Company"> | string | null
    questions?: InterviewQuestionListRelationFilter
    favoriteBy?: FavoriteCompanyListRelationFilter
    contributions?: UserContributedQuestionListRelationFilter
  }

  export type CompanyOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrderInput | SortOrder
    location?: SortOrderInput | SortOrder
    industry?: SortOrderInput | SortOrder
    questions?: InterviewQuestionOrderByRelationAggregateInput
    favoriteBy?: FavoriteCompanyOrderByRelationAggregateInput
    contributions?: UserContributedQuestionOrderByRelationAggregateInput
  }

  export type CompanyWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    slug?: string
    AND?: CompanyWhereInput | CompanyWhereInput[]
    OR?: CompanyWhereInput[]
    NOT?: CompanyWhereInput | CompanyWhereInput[]
    name?: StringFilter<"Company"> | string
    description?: StringNullableFilter<"Company"> | string | null
    location?: StringNullableFilter<"Company"> | string | null
    industry?: StringNullableFilter<"Company"> | string | null
    questions?: InterviewQuestionListRelationFilter
    favoriteBy?: FavoriteCompanyListRelationFilter
    contributions?: UserContributedQuestionListRelationFilter
  }, "id" | "slug">

  export type CompanyOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrderInput | SortOrder
    location?: SortOrderInput | SortOrder
    industry?: SortOrderInput | SortOrder
    _count?: CompanyCountOrderByAggregateInput
    _avg?: CompanyAvgOrderByAggregateInput
    _max?: CompanyMaxOrderByAggregateInput
    _min?: CompanyMinOrderByAggregateInput
    _sum?: CompanySumOrderByAggregateInput
  }

  export type CompanyScalarWhereWithAggregatesInput = {
    AND?: CompanyScalarWhereWithAggregatesInput | CompanyScalarWhereWithAggregatesInput[]
    OR?: CompanyScalarWhereWithAggregatesInput[]
    NOT?: CompanyScalarWhereWithAggregatesInput | CompanyScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Company"> | number
    name?: StringWithAggregatesFilter<"Company"> | string
    slug?: StringWithAggregatesFilter<"Company"> | string
    description?: StringNullableWithAggregatesFilter<"Company"> | string | null
    location?: StringNullableWithAggregatesFilter<"Company"> | string | null
    industry?: StringNullableWithAggregatesFilter<"Company"> | string | null
  }

  export type InterviewQuestionWhereInput = {
    AND?: InterviewQuestionWhereInput | InterviewQuestionWhereInput[]
    OR?: InterviewQuestionWhereInput[]
    NOT?: InterviewQuestionWhereInput | InterviewQuestionWhereInput[]
    id?: IntFilter<"InterviewQuestion"> | number
    companyId?: IntFilter<"InterviewQuestion"> | number
    questionText?: StringFilter<"InterviewQuestion"> | string
    questionType?: StringFilter<"InterviewQuestion"> | string
    difficulty?: StringFilter<"InterviewQuestion"> | string
    role?: StringNullableFilter<"InterviewQuestion"> | string | null
    interviewDate?: StringNullableFilter<"InterviewQuestion"> | string | null
    company?: XOR<CompanyScalarRelationFilter, CompanyWhereInput>
    favoritedBy?: FavoriteQuestionListRelationFilter
  }

  export type InterviewQuestionOrderByWithRelationInput = {
    id?: SortOrder
    companyId?: SortOrder
    questionText?: SortOrder
    questionType?: SortOrder
    difficulty?: SortOrder
    role?: SortOrderInput | SortOrder
    interviewDate?: SortOrderInput | SortOrder
    company?: CompanyOrderByWithRelationInput
    favoritedBy?: FavoriteQuestionOrderByRelationAggregateInput
  }

  export type InterviewQuestionWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: InterviewQuestionWhereInput | InterviewQuestionWhereInput[]
    OR?: InterviewQuestionWhereInput[]
    NOT?: InterviewQuestionWhereInput | InterviewQuestionWhereInput[]
    companyId?: IntFilter<"InterviewQuestion"> | number
    questionText?: StringFilter<"InterviewQuestion"> | string
    questionType?: StringFilter<"InterviewQuestion"> | string
    difficulty?: StringFilter<"InterviewQuestion"> | string
    role?: StringNullableFilter<"InterviewQuestion"> | string | null
    interviewDate?: StringNullableFilter<"InterviewQuestion"> | string | null
    company?: XOR<CompanyScalarRelationFilter, CompanyWhereInput>
    favoritedBy?: FavoriteQuestionListRelationFilter
  }, "id">

  export type InterviewQuestionOrderByWithAggregationInput = {
    id?: SortOrder
    companyId?: SortOrder
    questionText?: SortOrder
    questionType?: SortOrder
    difficulty?: SortOrder
    role?: SortOrderInput | SortOrder
    interviewDate?: SortOrderInput | SortOrder
    _count?: InterviewQuestionCountOrderByAggregateInput
    _avg?: InterviewQuestionAvgOrderByAggregateInput
    _max?: InterviewQuestionMaxOrderByAggregateInput
    _min?: InterviewQuestionMinOrderByAggregateInput
    _sum?: InterviewQuestionSumOrderByAggregateInput
  }

  export type InterviewQuestionScalarWhereWithAggregatesInput = {
    AND?: InterviewQuestionScalarWhereWithAggregatesInput | InterviewQuestionScalarWhereWithAggregatesInput[]
    OR?: InterviewQuestionScalarWhereWithAggregatesInput[]
    NOT?: InterviewQuestionScalarWhereWithAggregatesInput | InterviewQuestionScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"InterviewQuestion"> | number
    companyId?: IntWithAggregatesFilter<"InterviewQuestion"> | number
    questionText?: StringWithAggregatesFilter<"InterviewQuestion"> | string
    questionType?: StringWithAggregatesFilter<"InterviewQuestion"> | string
    difficulty?: StringWithAggregatesFilter<"InterviewQuestion"> | string
    role?: StringNullableWithAggregatesFilter<"InterviewQuestion"> | string | null
    interviewDate?: StringNullableWithAggregatesFilter<"InterviewQuestion"> | string | null
  }

  export type FavoriteQuestionWhereInput = {
    AND?: FavoriteQuestionWhereInput | FavoriteQuestionWhereInput[]
    OR?: FavoriteQuestionWhereInput[]
    NOT?: FavoriteQuestionWhereInput | FavoriteQuestionWhereInput[]
    id?: IntFilter<"FavoriteQuestion"> | number
    userId?: IntFilter<"FavoriteQuestion"> | number
    questionId?: IntFilter<"FavoriteQuestion"> | number
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    question?: XOR<InterviewQuestionScalarRelationFilter, InterviewQuestionWhereInput>
  }

  export type FavoriteQuestionOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    questionId?: SortOrder
    user?: UserOrderByWithRelationInput
    question?: InterviewQuestionOrderByWithRelationInput
  }

  export type FavoriteQuestionWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    userId_questionId?: FavoriteQuestionUserIdQuestionIdCompoundUniqueInput
    AND?: FavoriteQuestionWhereInput | FavoriteQuestionWhereInput[]
    OR?: FavoriteQuestionWhereInput[]
    NOT?: FavoriteQuestionWhereInput | FavoriteQuestionWhereInput[]
    userId?: IntFilter<"FavoriteQuestion"> | number
    questionId?: IntFilter<"FavoriteQuestion"> | number
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    question?: XOR<InterviewQuestionScalarRelationFilter, InterviewQuestionWhereInput>
  }, "id" | "userId_questionId">

  export type FavoriteQuestionOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    questionId?: SortOrder
    _count?: FavoriteQuestionCountOrderByAggregateInput
    _avg?: FavoriteQuestionAvgOrderByAggregateInput
    _max?: FavoriteQuestionMaxOrderByAggregateInput
    _min?: FavoriteQuestionMinOrderByAggregateInput
    _sum?: FavoriteQuestionSumOrderByAggregateInput
  }

  export type FavoriteQuestionScalarWhereWithAggregatesInput = {
    AND?: FavoriteQuestionScalarWhereWithAggregatesInput | FavoriteQuestionScalarWhereWithAggregatesInput[]
    OR?: FavoriteQuestionScalarWhereWithAggregatesInput[]
    NOT?: FavoriteQuestionScalarWhereWithAggregatesInput | FavoriteQuestionScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"FavoriteQuestion"> | number
    userId?: IntWithAggregatesFilter<"FavoriteQuestion"> | number
    questionId?: IntWithAggregatesFilter<"FavoriteQuestion"> | number
  }

  export type FavoriteCompanyWhereInput = {
    AND?: FavoriteCompanyWhereInput | FavoriteCompanyWhereInput[]
    OR?: FavoriteCompanyWhereInput[]
    NOT?: FavoriteCompanyWhereInput | FavoriteCompanyWhereInput[]
    id?: IntFilter<"FavoriteCompany"> | number
    userId?: IntFilter<"FavoriteCompany"> | number
    companyId?: IntFilter<"FavoriteCompany"> | number
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    company?: XOR<CompanyScalarRelationFilter, CompanyWhereInput>
  }

  export type FavoriteCompanyOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
    user?: UserOrderByWithRelationInput
    company?: CompanyOrderByWithRelationInput
  }

  export type FavoriteCompanyWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    userId_companyId?: FavoriteCompanyUserIdCompanyIdCompoundUniqueInput
    AND?: FavoriteCompanyWhereInput | FavoriteCompanyWhereInput[]
    OR?: FavoriteCompanyWhereInput[]
    NOT?: FavoriteCompanyWhereInput | FavoriteCompanyWhereInput[]
    userId?: IntFilter<"FavoriteCompany"> | number
    companyId?: IntFilter<"FavoriteCompany"> | number
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    company?: XOR<CompanyScalarRelationFilter, CompanyWhereInput>
  }, "id" | "userId_companyId">

  export type FavoriteCompanyOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
    _count?: FavoriteCompanyCountOrderByAggregateInput
    _avg?: FavoriteCompanyAvgOrderByAggregateInput
    _max?: FavoriteCompanyMaxOrderByAggregateInput
    _min?: FavoriteCompanyMinOrderByAggregateInput
    _sum?: FavoriteCompanySumOrderByAggregateInput
  }

  export type FavoriteCompanyScalarWhereWithAggregatesInput = {
    AND?: FavoriteCompanyScalarWhereWithAggregatesInput | FavoriteCompanyScalarWhereWithAggregatesInput[]
    OR?: FavoriteCompanyScalarWhereWithAggregatesInput[]
    NOT?: FavoriteCompanyScalarWhereWithAggregatesInput | FavoriteCompanyScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"FavoriteCompany"> | number
    userId?: IntWithAggregatesFilter<"FavoriteCompany"> | number
    companyId?: IntWithAggregatesFilter<"FavoriteCompany"> | number
  }

  export type UserContributedQuestionWhereInput = {
    AND?: UserContributedQuestionWhereInput | UserContributedQuestionWhereInput[]
    OR?: UserContributedQuestionWhereInput[]
    NOT?: UserContributedQuestionWhereInput | UserContributedQuestionWhereInput[]
    id?: IntFilter<"UserContributedQuestion"> | number
    userId?: IntFilter<"UserContributedQuestion"> | number
    companyId?: IntFilter<"UserContributedQuestion"> | number
    questionText?: StringFilter<"UserContributedQuestion"> | string
    questionType?: StringFilter<"UserContributedQuestion"> | string
    difficulty?: StringFilter<"UserContributedQuestion"> | string
    role?: StringNullableFilter<"UserContributedQuestion"> | string | null
    interviewDate?: StringNullableFilter<"UserContributedQuestion"> | string | null
    experienceNotes?: StringNullableFilter<"UserContributedQuestion"> | string | null
    isApproved?: BoolFilter<"UserContributedQuestion"> | boolean
    createdAt?: DateTimeFilter<"UserContributedQuestion"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    company?: XOR<CompanyScalarRelationFilter, CompanyWhereInput>
  }

  export type UserContributedQuestionOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
    questionText?: SortOrder
    questionType?: SortOrder
    difficulty?: SortOrder
    role?: SortOrderInput | SortOrder
    interviewDate?: SortOrderInput | SortOrder
    experienceNotes?: SortOrderInput | SortOrder
    isApproved?: SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
    company?: CompanyOrderByWithRelationInput
  }

  export type UserContributedQuestionWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: UserContributedQuestionWhereInput | UserContributedQuestionWhereInput[]
    OR?: UserContributedQuestionWhereInput[]
    NOT?: UserContributedQuestionWhereInput | UserContributedQuestionWhereInput[]
    userId?: IntFilter<"UserContributedQuestion"> | number
    companyId?: IntFilter<"UserContributedQuestion"> | number
    questionText?: StringFilter<"UserContributedQuestion"> | string
    questionType?: StringFilter<"UserContributedQuestion"> | string
    difficulty?: StringFilter<"UserContributedQuestion"> | string
    role?: StringNullableFilter<"UserContributedQuestion"> | string | null
    interviewDate?: StringNullableFilter<"UserContributedQuestion"> | string | null
    experienceNotes?: StringNullableFilter<"UserContributedQuestion"> | string | null
    isApproved?: BoolFilter<"UserContributedQuestion"> | boolean
    createdAt?: DateTimeFilter<"UserContributedQuestion"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    company?: XOR<CompanyScalarRelationFilter, CompanyWhereInput>
  }, "id">

  export type UserContributedQuestionOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
    questionText?: SortOrder
    questionType?: SortOrder
    difficulty?: SortOrder
    role?: SortOrderInput | SortOrder
    interviewDate?: SortOrderInput | SortOrder
    experienceNotes?: SortOrderInput | SortOrder
    isApproved?: SortOrder
    createdAt?: SortOrder
    _count?: UserContributedQuestionCountOrderByAggregateInput
    _avg?: UserContributedQuestionAvgOrderByAggregateInput
    _max?: UserContributedQuestionMaxOrderByAggregateInput
    _min?: UserContributedQuestionMinOrderByAggregateInput
    _sum?: UserContributedQuestionSumOrderByAggregateInput
  }

  export type UserContributedQuestionScalarWhereWithAggregatesInput = {
    AND?: UserContributedQuestionScalarWhereWithAggregatesInput | UserContributedQuestionScalarWhereWithAggregatesInput[]
    OR?: UserContributedQuestionScalarWhereWithAggregatesInput[]
    NOT?: UserContributedQuestionScalarWhereWithAggregatesInput | UserContributedQuestionScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"UserContributedQuestion"> | number
    userId?: IntWithAggregatesFilter<"UserContributedQuestion"> | number
    companyId?: IntWithAggregatesFilter<"UserContributedQuestion"> | number
    questionText?: StringWithAggregatesFilter<"UserContributedQuestion"> | string
    questionType?: StringWithAggregatesFilter<"UserContributedQuestion"> | string
    difficulty?: StringWithAggregatesFilter<"UserContributedQuestion"> | string
    role?: StringNullableWithAggregatesFilter<"UserContributedQuestion"> | string | null
    interviewDate?: StringNullableWithAggregatesFilter<"UserContributedQuestion"> | string | null
    experienceNotes?: StringNullableWithAggregatesFilter<"UserContributedQuestion"> | string | null
    isApproved?: BoolWithAggregatesFilter<"UserContributedQuestion"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"UserContributedQuestion"> | Date | string
  }

  export type UserCreateInput = {
    username: string
    email: string
    passwordHash?: string | null
    createdAt?: Date | string
    favoriteQuestions?: FavoriteQuestionCreateNestedManyWithoutUserInput
    favoriteCompanies?: FavoriteCompanyCreateNestedManyWithoutUserInput
    contributions?: UserContributedQuestionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: number
    username: string
    email: string
    passwordHash?: string | null
    createdAt?: Date | string
    favoriteQuestions?: FavoriteQuestionUncheckedCreateNestedManyWithoutUserInput
    favoriteCompanies?: FavoriteCompanyUncheckedCreateNestedManyWithoutUserInput
    contributions?: UserContributedQuestionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    favoriteQuestions?: FavoriteQuestionUpdateManyWithoutUserNestedInput
    favoriteCompanies?: FavoriteCompanyUpdateManyWithoutUserNestedInput
    contributions?: UserContributedQuestionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    favoriteQuestions?: FavoriteQuestionUncheckedUpdateManyWithoutUserNestedInput
    favoriteCompanies?: FavoriteCompanyUncheckedUpdateManyWithoutUserNestedInput
    contributions?: UserContributedQuestionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: number
    username: string
    email: string
    passwordHash?: string | null
    createdAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CompanyCreateInput = {
    name: string
    slug: string
    description?: string | null
    location?: string | null
    industry?: string | null
    questions?: InterviewQuestionCreateNestedManyWithoutCompanyInput
    favoriteBy?: FavoriteCompanyCreateNestedManyWithoutCompanyInput
    contributions?: UserContributedQuestionCreateNestedManyWithoutCompanyInput
  }

  export type CompanyUncheckedCreateInput = {
    id?: number
    name: string
    slug: string
    description?: string | null
    location?: string | null
    industry?: string | null
    questions?: InterviewQuestionUncheckedCreateNestedManyWithoutCompanyInput
    favoriteBy?: FavoriteCompanyUncheckedCreateNestedManyWithoutCompanyInput
    contributions?: UserContributedQuestionUncheckedCreateNestedManyWithoutCompanyInput
  }

  export type CompanyUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    industry?: NullableStringFieldUpdateOperationsInput | string | null
    questions?: InterviewQuestionUpdateManyWithoutCompanyNestedInput
    favoriteBy?: FavoriteCompanyUpdateManyWithoutCompanyNestedInput
    contributions?: UserContributedQuestionUpdateManyWithoutCompanyNestedInput
  }

  export type CompanyUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    industry?: NullableStringFieldUpdateOperationsInput | string | null
    questions?: InterviewQuestionUncheckedUpdateManyWithoutCompanyNestedInput
    favoriteBy?: FavoriteCompanyUncheckedUpdateManyWithoutCompanyNestedInput
    contributions?: UserContributedQuestionUncheckedUpdateManyWithoutCompanyNestedInput
  }

  export type CompanyCreateManyInput = {
    id?: number
    name: string
    slug: string
    description?: string | null
    location?: string | null
    industry?: string | null
  }

  export type CompanyUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    industry?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CompanyUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    industry?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type InterviewQuestionCreateInput = {
    questionText: string
    questionType?: string
    difficulty?: string
    role?: string | null
    interviewDate?: string | null
    company: CompanyCreateNestedOneWithoutQuestionsInput
    favoritedBy?: FavoriteQuestionCreateNestedManyWithoutQuestionInput
  }

  export type InterviewQuestionUncheckedCreateInput = {
    id?: number
    companyId: number
    questionText: string
    questionType?: string
    difficulty?: string
    role?: string | null
    interviewDate?: string | null
    favoritedBy?: FavoriteQuestionUncheckedCreateNestedManyWithoutQuestionInput
  }

  export type InterviewQuestionUpdateInput = {
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    company?: CompanyUpdateOneRequiredWithoutQuestionsNestedInput
    favoritedBy?: FavoriteQuestionUpdateManyWithoutQuestionNestedInput
  }

  export type InterviewQuestionUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    companyId?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    favoritedBy?: FavoriteQuestionUncheckedUpdateManyWithoutQuestionNestedInput
  }

  export type InterviewQuestionCreateManyInput = {
    id?: number
    companyId: number
    questionText: string
    questionType?: string
    difficulty?: string
    role?: string | null
    interviewDate?: string | null
  }

  export type InterviewQuestionUpdateManyMutationInput = {
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type InterviewQuestionUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    companyId?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FavoriteQuestionCreateInput = {
    user: UserCreateNestedOneWithoutFavoriteQuestionsInput
    question: InterviewQuestionCreateNestedOneWithoutFavoritedByInput
  }

  export type FavoriteQuestionUncheckedCreateInput = {
    id?: number
    userId: number
    questionId: number
  }

  export type FavoriteQuestionUpdateInput = {
    user?: UserUpdateOneRequiredWithoutFavoriteQuestionsNestedInput
    question?: InterviewQuestionUpdateOneRequiredWithoutFavoritedByNestedInput
  }

  export type FavoriteQuestionUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    questionId?: IntFieldUpdateOperationsInput | number
  }

  export type FavoriteQuestionCreateManyInput = {
    id?: number
    userId: number
    questionId: number
  }

  export type FavoriteQuestionUpdateManyMutationInput = {

  }

  export type FavoriteQuestionUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    questionId?: IntFieldUpdateOperationsInput | number
  }

  export type FavoriteCompanyCreateInput = {
    user: UserCreateNestedOneWithoutFavoriteCompaniesInput
    company: CompanyCreateNestedOneWithoutFavoriteByInput
  }

  export type FavoriteCompanyUncheckedCreateInput = {
    id?: number
    userId: number
    companyId: number
  }

  export type FavoriteCompanyUpdateInput = {
    user?: UserUpdateOneRequiredWithoutFavoriteCompaniesNestedInput
    company?: CompanyUpdateOneRequiredWithoutFavoriteByNestedInput
  }

  export type FavoriteCompanyUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    companyId?: IntFieldUpdateOperationsInput | number
  }

  export type FavoriteCompanyCreateManyInput = {
    id?: number
    userId: number
    companyId: number
  }

  export type FavoriteCompanyUpdateManyMutationInput = {

  }

  export type FavoriteCompanyUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    companyId?: IntFieldUpdateOperationsInput | number
  }

  export type UserContributedQuestionCreateInput = {
    questionText: string
    questionType?: string
    difficulty?: string
    role?: string | null
    interviewDate?: string | null
    experienceNotes?: string | null
    isApproved?: boolean
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutContributionsInput
    company: CompanyCreateNestedOneWithoutContributionsInput
  }

  export type UserContributedQuestionUncheckedCreateInput = {
    id?: number
    userId: number
    companyId: number
    questionText: string
    questionType?: string
    difficulty?: string
    role?: string | null
    interviewDate?: string | null
    experienceNotes?: string | null
    isApproved?: boolean
    createdAt?: Date | string
  }

  export type UserContributedQuestionUpdateInput = {
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    experienceNotes?: NullableStringFieldUpdateOperationsInput | string | null
    isApproved?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutContributionsNestedInput
    company?: CompanyUpdateOneRequiredWithoutContributionsNestedInput
  }

  export type UserContributedQuestionUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    companyId?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    experienceNotes?: NullableStringFieldUpdateOperationsInput | string | null
    isApproved?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserContributedQuestionCreateManyInput = {
    id?: number
    userId: number
    companyId: number
    questionText: string
    questionType?: string
    difficulty?: string
    role?: string | null
    interviewDate?: string | null
    experienceNotes?: string | null
    isApproved?: boolean
    createdAt?: Date | string
  }

  export type UserContributedQuestionUpdateManyMutationInput = {
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    experienceNotes?: NullableStringFieldUpdateOperationsInput | string | null
    isApproved?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserContributedQuestionUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    companyId?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    experienceNotes?: NullableStringFieldUpdateOperationsInput | string | null
    isApproved?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type FavoriteQuestionListRelationFilter = {
    every?: FavoriteQuestionWhereInput
    some?: FavoriteQuestionWhereInput
    none?: FavoriteQuestionWhereInput
  }

  export type FavoriteCompanyListRelationFilter = {
    every?: FavoriteCompanyWhereInput
    some?: FavoriteCompanyWhereInput
    none?: FavoriteCompanyWhereInput
  }

  export type UserContributedQuestionListRelationFilter = {
    every?: UserContributedQuestionWhereInput
    some?: UserContributedQuestionWhereInput
    none?: UserContributedQuestionWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type FavoriteQuestionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FavoriteCompanyOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserContributedQuestionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    createdAt?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    createdAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    createdAt?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type InterviewQuestionListRelationFilter = {
    every?: InterviewQuestionWhereInput
    some?: InterviewQuestionWhereInput
    none?: InterviewQuestionWhereInput
  }

  export type InterviewQuestionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CompanyCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    location?: SortOrder
    industry?: SortOrder
  }

  export type CompanyAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type CompanyMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    location?: SortOrder
    industry?: SortOrder
  }

  export type CompanyMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    location?: SortOrder
    industry?: SortOrder
  }

  export type CompanySumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type CompanyScalarRelationFilter = {
    is?: CompanyWhereInput
    isNot?: CompanyWhereInput
  }

  export type InterviewQuestionCountOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    questionText?: SortOrder
    questionType?: SortOrder
    difficulty?: SortOrder
    role?: SortOrder
    interviewDate?: SortOrder
  }

  export type InterviewQuestionAvgOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
  }

  export type InterviewQuestionMaxOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    questionText?: SortOrder
    questionType?: SortOrder
    difficulty?: SortOrder
    role?: SortOrder
    interviewDate?: SortOrder
  }

  export type InterviewQuestionMinOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    questionText?: SortOrder
    questionType?: SortOrder
    difficulty?: SortOrder
    role?: SortOrder
    interviewDate?: SortOrder
  }

  export type InterviewQuestionSumOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type InterviewQuestionScalarRelationFilter = {
    is?: InterviewQuestionWhereInput
    isNot?: InterviewQuestionWhereInput
  }

  export type FavoriteQuestionUserIdQuestionIdCompoundUniqueInput = {
    userId: number
    questionId: number
  }

  export type FavoriteQuestionCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    questionId?: SortOrder
  }

  export type FavoriteQuestionAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    questionId?: SortOrder
  }

  export type FavoriteQuestionMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    questionId?: SortOrder
  }

  export type FavoriteQuestionMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    questionId?: SortOrder
  }

  export type FavoriteQuestionSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    questionId?: SortOrder
  }

  export type FavoriteCompanyUserIdCompanyIdCompoundUniqueInput = {
    userId: number
    companyId: number
  }

  export type FavoriteCompanyCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
  }

  export type FavoriteCompanyAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
  }

  export type FavoriteCompanyMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
  }

  export type FavoriteCompanyMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
  }

  export type FavoriteCompanySumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type UserContributedQuestionCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
    questionText?: SortOrder
    questionType?: SortOrder
    difficulty?: SortOrder
    role?: SortOrder
    interviewDate?: SortOrder
    experienceNotes?: SortOrder
    isApproved?: SortOrder
    createdAt?: SortOrder
  }

  export type UserContributedQuestionAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
  }

  export type UserContributedQuestionMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
    questionText?: SortOrder
    questionType?: SortOrder
    difficulty?: SortOrder
    role?: SortOrder
    interviewDate?: SortOrder
    experienceNotes?: SortOrder
    isApproved?: SortOrder
    createdAt?: SortOrder
  }

  export type UserContributedQuestionMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
    questionText?: SortOrder
    questionType?: SortOrder
    difficulty?: SortOrder
    role?: SortOrder
    interviewDate?: SortOrder
    experienceNotes?: SortOrder
    isApproved?: SortOrder
    createdAt?: SortOrder
  }

  export type UserContributedQuestionSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type FavoriteQuestionCreateNestedManyWithoutUserInput = {
    create?: XOR<FavoriteQuestionCreateWithoutUserInput, FavoriteQuestionUncheckedCreateWithoutUserInput> | FavoriteQuestionCreateWithoutUserInput[] | FavoriteQuestionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: FavoriteQuestionCreateOrConnectWithoutUserInput | FavoriteQuestionCreateOrConnectWithoutUserInput[]
    createMany?: FavoriteQuestionCreateManyUserInputEnvelope
    connect?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
  }

  export type FavoriteCompanyCreateNestedManyWithoutUserInput = {
    create?: XOR<FavoriteCompanyCreateWithoutUserInput, FavoriteCompanyUncheckedCreateWithoutUserInput> | FavoriteCompanyCreateWithoutUserInput[] | FavoriteCompanyUncheckedCreateWithoutUserInput[]
    connectOrCreate?: FavoriteCompanyCreateOrConnectWithoutUserInput | FavoriteCompanyCreateOrConnectWithoutUserInput[]
    createMany?: FavoriteCompanyCreateManyUserInputEnvelope
    connect?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
  }

  export type UserContributedQuestionCreateNestedManyWithoutUserInput = {
    create?: XOR<UserContributedQuestionCreateWithoutUserInput, UserContributedQuestionUncheckedCreateWithoutUserInput> | UserContributedQuestionCreateWithoutUserInput[] | UserContributedQuestionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserContributedQuestionCreateOrConnectWithoutUserInput | UserContributedQuestionCreateOrConnectWithoutUserInput[]
    createMany?: UserContributedQuestionCreateManyUserInputEnvelope
    connect?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
  }

  export type FavoriteQuestionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<FavoriteQuestionCreateWithoutUserInput, FavoriteQuestionUncheckedCreateWithoutUserInput> | FavoriteQuestionCreateWithoutUserInput[] | FavoriteQuestionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: FavoriteQuestionCreateOrConnectWithoutUserInput | FavoriteQuestionCreateOrConnectWithoutUserInput[]
    createMany?: FavoriteQuestionCreateManyUserInputEnvelope
    connect?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
  }

  export type FavoriteCompanyUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<FavoriteCompanyCreateWithoutUserInput, FavoriteCompanyUncheckedCreateWithoutUserInput> | FavoriteCompanyCreateWithoutUserInput[] | FavoriteCompanyUncheckedCreateWithoutUserInput[]
    connectOrCreate?: FavoriteCompanyCreateOrConnectWithoutUserInput | FavoriteCompanyCreateOrConnectWithoutUserInput[]
    createMany?: FavoriteCompanyCreateManyUserInputEnvelope
    connect?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
  }

  export type UserContributedQuestionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<UserContributedQuestionCreateWithoutUserInput, UserContributedQuestionUncheckedCreateWithoutUserInput> | UserContributedQuestionCreateWithoutUserInput[] | UserContributedQuestionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserContributedQuestionCreateOrConnectWithoutUserInput | UserContributedQuestionCreateOrConnectWithoutUserInput[]
    createMany?: UserContributedQuestionCreateManyUserInputEnvelope
    connect?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type FavoriteQuestionUpdateManyWithoutUserNestedInput = {
    create?: XOR<FavoriteQuestionCreateWithoutUserInput, FavoriteQuestionUncheckedCreateWithoutUserInput> | FavoriteQuestionCreateWithoutUserInput[] | FavoriteQuestionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: FavoriteQuestionCreateOrConnectWithoutUserInput | FavoriteQuestionCreateOrConnectWithoutUserInput[]
    upsert?: FavoriteQuestionUpsertWithWhereUniqueWithoutUserInput | FavoriteQuestionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: FavoriteQuestionCreateManyUserInputEnvelope
    set?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
    disconnect?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
    delete?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
    connect?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
    update?: FavoriteQuestionUpdateWithWhereUniqueWithoutUserInput | FavoriteQuestionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: FavoriteQuestionUpdateManyWithWhereWithoutUserInput | FavoriteQuestionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: FavoriteQuestionScalarWhereInput | FavoriteQuestionScalarWhereInput[]
  }

  export type FavoriteCompanyUpdateManyWithoutUserNestedInput = {
    create?: XOR<FavoriteCompanyCreateWithoutUserInput, FavoriteCompanyUncheckedCreateWithoutUserInput> | FavoriteCompanyCreateWithoutUserInput[] | FavoriteCompanyUncheckedCreateWithoutUserInput[]
    connectOrCreate?: FavoriteCompanyCreateOrConnectWithoutUserInput | FavoriteCompanyCreateOrConnectWithoutUserInput[]
    upsert?: FavoriteCompanyUpsertWithWhereUniqueWithoutUserInput | FavoriteCompanyUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: FavoriteCompanyCreateManyUserInputEnvelope
    set?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
    disconnect?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
    delete?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
    connect?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
    update?: FavoriteCompanyUpdateWithWhereUniqueWithoutUserInput | FavoriteCompanyUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: FavoriteCompanyUpdateManyWithWhereWithoutUserInput | FavoriteCompanyUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: FavoriteCompanyScalarWhereInput | FavoriteCompanyScalarWhereInput[]
  }

  export type UserContributedQuestionUpdateManyWithoutUserNestedInput = {
    create?: XOR<UserContributedQuestionCreateWithoutUserInput, UserContributedQuestionUncheckedCreateWithoutUserInput> | UserContributedQuestionCreateWithoutUserInput[] | UserContributedQuestionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserContributedQuestionCreateOrConnectWithoutUserInput | UserContributedQuestionCreateOrConnectWithoutUserInput[]
    upsert?: UserContributedQuestionUpsertWithWhereUniqueWithoutUserInput | UserContributedQuestionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: UserContributedQuestionCreateManyUserInputEnvelope
    set?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
    disconnect?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
    delete?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
    connect?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
    update?: UserContributedQuestionUpdateWithWhereUniqueWithoutUserInput | UserContributedQuestionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: UserContributedQuestionUpdateManyWithWhereWithoutUserInput | UserContributedQuestionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: UserContributedQuestionScalarWhereInput | UserContributedQuestionScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type FavoriteQuestionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<FavoriteQuestionCreateWithoutUserInput, FavoriteQuestionUncheckedCreateWithoutUserInput> | FavoriteQuestionCreateWithoutUserInput[] | FavoriteQuestionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: FavoriteQuestionCreateOrConnectWithoutUserInput | FavoriteQuestionCreateOrConnectWithoutUserInput[]
    upsert?: FavoriteQuestionUpsertWithWhereUniqueWithoutUserInput | FavoriteQuestionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: FavoriteQuestionCreateManyUserInputEnvelope
    set?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
    disconnect?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
    delete?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
    connect?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
    update?: FavoriteQuestionUpdateWithWhereUniqueWithoutUserInput | FavoriteQuestionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: FavoriteQuestionUpdateManyWithWhereWithoutUserInput | FavoriteQuestionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: FavoriteQuestionScalarWhereInput | FavoriteQuestionScalarWhereInput[]
  }

  export type FavoriteCompanyUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<FavoriteCompanyCreateWithoutUserInput, FavoriteCompanyUncheckedCreateWithoutUserInput> | FavoriteCompanyCreateWithoutUserInput[] | FavoriteCompanyUncheckedCreateWithoutUserInput[]
    connectOrCreate?: FavoriteCompanyCreateOrConnectWithoutUserInput | FavoriteCompanyCreateOrConnectWithoutUserInput[]
    upsert?: FavoriteCompanyUpsertWithWhereUniqueWithoutUserInput | FavoriteCompanyUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: FavoriteCompanyCreateManyUserInputEnvelope
    set?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
    disconnect?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
    delete?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
    connect?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
    update?: FavoriteCompanyUpdateWithWhereUniqueWithoutUserInput | FavoriteCompanyUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: FavoriteCompanyUpdateManyWithWhereWithoutUserInput | FavoriteCompanyUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: FavoriteCompanyScalarWhereInput | FavoriteCompanyScalarWhereInput[]
  }

  export type UserContributedQuestionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<UserContributedQuestionCreateWithoutUserInput, UserContributedQuestionUncheckedCreateWithoutUserInput> | UserContributedQuestionCreateWithoutUserInput[] | UserContributedQuestionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserContributedQuestionCreateOrConnectWithoutUserInput | UserContributedQuestionCreateOrConnectWithoutUserInput[]
    upsert?: UserContributedQuestionUpsertWithWhereUniqueWithoutUserInput | UserContributedQuestionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: UserContributedQuestionCreateManyUserInputEnvelope
    set?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
    disconnect?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
    delete?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
    connect?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
    update?: UserContributedQuestionUpdateWithWhereUniqueWithoutUserInput | UserContributedQuestionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: UserContributedQuestionUpdateManyWithWhereWithoutUserInput | UserContributedQuestionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: UserContributedQuestionScalarWhereInput | UserContributedQuestionScalarWhereInput[]
  }

  export type InterviewQuestionCreateNestedManyWithoutCompanyInput = {
    create?: XOR<InterviewQuestionCreateWithoutCompanyInput, InterviewQuestionUncheckedCreateWithoutCompanyInput> | InterviewQuestionCreateWithoutCompanyInput[] | InterviewQuestionUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: InterviewQuestionCreateOrConnectWithoutCompanyInput | InterviewQuestionCreateOrConnectWithoutCompanyInput[]
    createMany?: InterviewQuestionCreateManyCompanyInputEnvelope
    connect?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
  }

  export type FavoriteCompanyCreateNestedManyWithoutCompanyInput = {
    create?: XOR<FavoriteCompanyCreateWithoutCompanyInput, FavoriteCompanyUncheckedCreateWithoutCompanyInput> | FavoriteCompanyCreateWithoutCompanyInput[] | FavoriteCompanyUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: FavoriteCompanyCreateOrConnectWithoutCompanyInput | FavoriteCompanyCreateOrConnectWithoutCompanyInput[]
    createMany?: FavoriteCompanyCreateManyCompanyInputEnvelope
    connect?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
  }

  export type UserContributedQuestionCreateNestedManyWithoutCompanyInput = {
    create?: XOR<UserContributedQuestionCreateWithoutCompanyInput, UserContributedQuestionUncheckedCreateWithoutCompanyInput> | UserContributedQuestionCreateWithoutCompanyInput[] | UserContributedQuestionUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: UserContributedQuestionCreateOrConnectWithoutCompanyInput | UserContributedQuestionCreateOrConnectWithoutCompanyInput[]
    createMany?: UserContributedQuestionCreateManyCompanyInputEnvelope
    connect?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
  }

  export type InterviewQuestionUncheckedCreateNestedManyWithoutCompanyInput = {
    create?: XOR<InterviewQuestionCreateWithoutCompanyInput, InterviewQuestionUncheckedCreateWithoutCompanyInput> | InterviewQuestionCreateWithoutCompanyInput[] | InterviewQuestionUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: InterviewQuestionCreateOrConnectWithoutCompanyInput | InterviewQuestionCreateOrConnectWithoutCompanyInput[]
    createMany?: InterviewQuestionCreateManyCompanyInputEnvelope
    connect?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
  }

  export type FavoriteCompanyUncheckedCreateNestedManyWithoutCompanyInput = {
    create?: XOR<FavoriteCompanyCreateWithoutCompanyInput, FavoriteCompanyUncheckedCreateWithoutCompanyInput> | FavoriteCompanyCreateWithoutCompanyInput[] | FavoriteCompanyUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: FavoriteCompanyCreateOrConnectWithoutCompanyInput | FavoriteCompanyCreateOrConnectWithoutCompanyInput[]
    createMany?: FavoriteCompanyCreateManyCompanyInputEnvelope
    connect?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
  }

  export type UserContributedQuestionUncheckedCreateNestedManyWithoutCompanyInput = {
    create?: XOR<UserContributedQuestionCreateWithoutCompanyInput, UserContributedQuestionUncheckedCreateWithoutCompanyInput> | UserContributedQuestionCreateWithoutCompanyInput[] | UserContributedQuestionUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: UserContributedQuestionCreateOrConnectWithoutCompanyInput | UserContributedQuestionCreateOrConnectWithoutCompanyInput[]
    createMany?: UserContributedQuestionCreateManyCompanyInputEnvelope
    connect?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
  }

  export type InterviewQuestionUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<InterviewQuestionCreateWithoutCompanyInput, InterviewQuestionUncheckedCreateWithoutCompanyInput> | InterviewQuestionCreateWithoutCompanyInput[] | InterviewQuestionUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: InterviewQuestionCreateOrConnectWithoutCompanyInput | InterviewQuestionCreateOrConnectWithoutCompanyInput[]
    upsert?: InterviewQuestionUpsertWithWhereUniqueWithoutCompanyInput | InterviewQuestionUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: InterviewQuestionCreateManyCompanyInputEnvelope
    set?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
    disconnect?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
    delete?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
    connect?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
    update?: InterviewQuestionUpdateWithWhereUniqueWithoutCompanyInput | InterviewQuestionUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: InterviewQuestionUpdateManyWithWhereWithoutCompanyInput | InterviewQuestionUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: InterviewQuestionScalarWhereInput | InterviewQuestionScalarWhereInput[]
  }

  export type FavoriteCompanyUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<FavoriteCompanyCreateWithoutCompanyInput, FavoriteCompanyUncheckedCreateWithoutCompanyInput> | FavoriteCompanyCreateWithoutCompanyInput[] | FavoriteCompanyUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: FavoriteCompanyCreateOrConnectWithoutCompanyInput | FavoriteCompanyCreateOrConnectWithoutCompanyInput[]
    upsert?: FavoriteCompanyUpsertWithWhereUniqueWithoutCompanyInput | FavoriteCompanyUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: FavoriteCompanyCreateManyCompanyInputEnvelope
    set?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
    disconnect?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
    delete?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
    connect?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
    update?: FavoriteCompanyUpdateWithWhereUniqueWithoutCompanyInput | FavoriteCompanyUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: FavoriteCompanyUpdateManyWithWhereWithoutCompanyInput | FavoriteCompanyUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: FavoriteCompanyScalarWhereInput | FavoriteCompanyScalarWhereInput[]
  }

  export type UserContributedQuestionUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<UserContributedQuestionCreateWithoutCompanyInput, UserContributedQuestionUncheckedCreateWithoutCompanyInput> | UserContributedQuestionCreateWithoutCompanyInput[] | UserContributedQuestionUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: UserContributedQuestionCreateOrConnectWithoutCompanyInput | UserContributedQuestionCreateOrConnectWithoutCompanyInput[]
    upsert?: UserContributedQuestionUpsertWithWhereUniqueWithoutCompanyInput | UserContributedQuestionUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: UserContributedQuestionCreateManyCompanyInputEnvelope
    set?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
    disconnect?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
    delete?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
    connect?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
    update?: UserContributedQuestionUpdateWithWhereUniqueWithoutCompanyInput | UserContributedQuestionUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: UserContributedQuestionUpdateManyWithWhereWithoutCompanyInput | UserContributedQuestionUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: UserContributedQuestionScalarWhereInput | UserContributedQuestionScalarWhereInput[]
  }

  export type InterviewQuestionUncheckedUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<InterviewQuestionCreateWithoutCompanyInput, InterviewQuestionUncheckedCreateWithoutCompanyInput> | InterviewQuestionCreateWithoutCompanyInput[] | InterviewQuestionUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: InterviewQuestionCreateOrConnectWithoutCompanyInput | InterviewQuestionCreateOrConnectWithoutCompanyInput[]
    upsert?: InterviewQuestionUpsertWithWhereUniqueWithoutCompanyInput | InterviewQuestionUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: InterviewQuestionCreateManyCompanyInputEnvelope
    set?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
    disconnect?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
    delete?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
    connect?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
    update?: InterviewQuestionUpdateWithWhereUniqueWithoutCompanyInput | InterviewQuestionUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: InterviewQuestionUpdateManyWithWhereWithoutCompanyInput | InterviewQuestionUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: InterviewQuestionScalarWhereInput | InterviewQuestionScalarWhereInput[]
  }

  export type FavoriteCompanyUncheckedUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<FavoriteCompanyCreateWithoutCompanyInput, FavoriteCompanyUncheckedCreateWithoutCompanyInput> | FavoriteCompanyCreateWithoutCompanyInput[] | FavoriteCompanyUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: FavoriteCompanyCreateOrConnectWithoutCompanyInput | FavoriteCompanyCreateOrConnectWithoutCompanyInput[]
    upsert?: FavoriteCompanyUpsertWithWhereUniqueWithoutCompanyInput | FavoriteCompanyUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: FavoriteCompanyCreateManyCompanyInputEnvelope
    set?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
    disconnect?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
    delete?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
    connect?: FavoriteCompanyWhereUniqueInput | FavoriteCompanyWhereUniqueInput[]
    update?: FavoriteCompanyUpdateWithWhereUniqueWithoutCompanyInput | FavoriteCompanyUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: FavoriteCompanyUpdateManyWithWhereWithoutCompanyInput | FavoriteCompanyUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: FavoriteCompanyScalarWhereInput | FavoriteCompanyScalarWhereInput[]
  }

  export type UserContributedQuestionUncheckedUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<UserContributedQuestionCreateWithoutCompanyInput, UserContributedQuestionUncheckedCreateWithoutCompanyInput> | UserContributedQuestionCreateWithoutCompanyInput[] | UserContributedQuestionUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: UserContributedQuestionCreateOrConnectWithoutCompanyInput | UserContributedQuestionCreateOrConnectWithoutCompanyInput[]
    upsert?: UserContributedQuestionUpsertWithWhereUniqueWithoutCompanyInput | UserContributedQuestionUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: UserContributedQuestionCreateManyCompanyInputEnvelope
    set?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
    disconnect?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
    delete?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
    connect?: UserContributedQuestionWhereUniqueInput | UserContributedQuestionWhereUniqueInput[]
    update?: UserContributedQuestionUpdateWithWhereUniqueWithoutCompanyInput | UserContributedQuestionUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: UserContributedQuestionUpdateManyWithWhereWithoutCompanyInput | UserContributedQuestionUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: UserContributedQuestionScalarWhereInput | UserContributedQuestionScalarWhereInput[]
  }

  export type CompanyCreateNestedOneWithoutQuestionsInput = {
    create?: XOR<CompanyCreateWithoutQuestionsInput, CompanyUncheckedCreateWithoutQuestionsInput>
    connectOrCreate?: CompanyCreateOrConnectWithoutQuestionsInput
    connect?: CompanyWhereUniqueInput
  }

  export type FavoriteQuestionCreateNestedManyWithoutQuestionInput = {
    create?: XOR<FavoriteQuestionCreateWithoutQuestionInput, FavoriteQuestionUncheckedCreateWithoutQuestionInput> | FavoriteQuestionCreateWithoutQuestionInput[] | FavoriteQuestionUncheckedCreateWithoutQuestionInput[]
    connectOrCreate?: FavoriteQuestionCreateOrConnectWithoutQuestionInput | FavoriteQuestionCreateOrConnectWithoutQuestionInput[]
    createMany?: FavoriteQuestionCreateManyQuestionInputEnvelope
    connect?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
  }

  export type FavoriteQuestionUncheckedCreateNestedManyWithoutQuestionInput = {
    create?: XOR<FavoriteQuestionCreateWithoutQuestionInput, FavoriteQuestionUncheckedCreateWithoutQuestionInput> | FavoriteQuestionCreateWithoutQuestionInput[] | FavoriteQuestionUncheckedCreateWithoutQuestionInput[]
    connectOrCreate?: FavoriteQuestionCreateOrConnectWithoutQuestionInput | FavoriteQuestionCreateOrConnectWithoutQuestionInput[]
    createMany?: FavoriteQuestionCreateManyQuestionInputEnvelope
    connect?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
  }

  export type CompanyUpdateOneRequiredWithoutQuestionsNestedInput = {
    create?: XOR<CompanyCreateWithoutQuestionsInput, CompanyUncheckedCreateWithoutQuestionsInput>
    connectOrCreate?: CompanyCreateOrConnectWithoutQuestionsInput
    upsert?: CompanyUpsertWithoutQuestionsInput
    connect?: CompanyWhereUniqueInput
    update?: XOR<XOR<CompanyUpdateToOneWithWhereWithoutQuestionsInput, CompanyUpdateWithoutQuestionsInput>, CompanyUncheckedUpdateWithoutQuestionsInput>
  }

  export type FavoriteQuestionUpdateManyWithoutQuestionNestedInput = {
    create?: XOR<FavoriteQuestionCreateWithoutQuestionInput, FavoriteQuestionUncheckedCreateWithoutQuestionInput> | FavoriteQuestionCreateWithoutQuestionInput[] | FavoriteQuestionUncheckedCreateWithoutQuestionInput[]
    connectOrCreate?: FavoriteQuestionCreateOrConnectWithoutQuestionInput | FavoriteQuestionCreateOrConnectWithoutQuestionInput[]
    upsert?: FavoriteQuestionUpsertWithWhereUniqueWithoutQuestionInput | FavoriteQuestionUpsertWithWhereUniqueWithoutQuestionInput[]
    createMany?: FavoriteQuestionCreateManyQuestionInputEnvelope
    set?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
    disconnect?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
    delete?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
    connect?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
    update?: FavoriteQuestionUpdateWithWhereUniqueWithoutQuestionInput | FavoriteQuestionUpdateWithWhereUniqueWithoutQuestionInput[]
    updateMany?: FavoriteQuestionUpdateManyWithWhereWithoutQuestionInput | FavoriteQuestionUpdateManyWithWhereWithoutQuestionInput[]
    deleteMany?: FavoriteQuestionScalarWhereInput | FavoriteQuestionScalarWhereInput[]
  }

  export type FavoriteQuestionUncheckedUpdateManyWithoutQuestionNestedInput = {
    create?: XOR<FavoriteQuestionCreateWithoutQuestionInput, FavoriteQuestionUncheckedCreateWithoutQuestionInput> | FavoriteQuestionCreateWithoutQuestionInput[] | FavoriteQuestionUncheckedCreateWithoutQuestionInput[]
    connectOrCreate?: FavoriteQuestionCreateOrConnectWithoutQuestionInput | FavoriteQuestionCreateOrConnectWithoutQuestionInput[]
    upsert?: FavoriteQuestionUpsertWithWhereUniqueWithoutQuestionInput | FavoriteQuestionUpsertWithWhereUniqueWithoutQuestionInput[]
    createMany?: FavoriteQuestionCreateManyQuestionInputEnvelope
    set?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
    disconnect?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
    delete?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
    connect?: FavoriteQuestionWhereUniqueInput | FavoriteQuestionWhereUniqueInput[]
    update?: FavoriteQuestionUpdateWithWhereUniqueWithoutQuestionInput | FavoriteQuestionUpdateWithWhereUniqueWithoutQuestionInput[]
    updateMany?: FavoriteQuestionUpdateManyWithWhereWithoutQuestionInput | FavoriteQuestionUpdateManyWithWhereWithoutQuestionInput[]
    deleteMany?: FavoriteQuestionScalarWhereInput | FavoriteQuestionScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutFavoriteQuestionsInput = {
    create?: XOR<UserCreateWithoutFavoriteQuestionsInput, UserUncheckedCreateWithoutFavoriteQuestionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutFavoriteQuestionsInput
    connect?: UserWhereUniqueInput
  }

  export type InterviewQuestionCreateNestedOneWithoutFavoritedByInput = {
    create?: XOR<InterviewQuestionCreateWithoutFavoritedByInput, InterviewQuestionUncheckedCreateWithoutFavoritedByInput>
    connectOrCreate?: InterviewQuestionCreateOrConnectWithoutFavoritedByInput
    connect?: InterviewQuestionWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutFavoriteQuestionsNestedInput = {
    create?: XOR<UserCreateWithoutFavoriteQuestionsInput, UserUncheckedCreateWithoutFavoriteQuestionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutFavoriteQuestionsInput
    upsert?: UserUpsertWithoutFavoriteQuestionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutFavoriteQuestionsInput, UserUpdateWithoutFavoriteQuestionsInput>, UserUncheckedUpdateWithoutFavoriteQuestionsInput>
  }

  export type InterviewQuestionUpdateOneRequiredWithoutFavoritedByNestedInput = {
    create?: XOR<InterviewQuestionCreateWithoutFavoritedByInput, InterviewQuestionUncheckedCreateWithoutFavoritedByInput>
    connectOrCreate?: InterviewQuestionCreateOrConnectWithoutFavoritedByInput
    upsert?: InterviewQuestionUpsertWithoutFavoritedByInput
    connect?: InterviewQuestionWhereUniqueInput
    update?: XOR<XOR<InterviewQuestionUpdateToOneWithWhereWithoutFavoritedByInput, InterviewQuestionUpdateWithoutFavoritedByInput>, InterviewQuestionUncheckedUpdateWithoutFavoritedByInput>
  }

  export type UserCreateNestedOneWithoutFavoriteCompaniesInput = {
    create?: XOR<UserCreateWithoutFavoriteCompaniesInput, UserUncheckedCreateWithoutFavoriteCompaniesInput>
    connectOrCreate?: UserCreateOrConnectWithoutFavoriteCompaniesInput
    connect?: UserWhereUniqueInput
  }

  export type CompanyCreateNestedOneWithoutFavoriteByInput = {
    create?: XOR<CompanyCreateWithoutFavoriteByInput, CompanyUncheckedCreateWithoutFavoriteByInput>
    connectOrCreate?: CompanyCreateOrConnectWithoutFavoriteByInput
    connect?: CompanyWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutFavoriteCompaniesNestedInput = {
    create?: XOR<UserCreateWithoutFavoriteCompaniesInput, UserUncheckedCreateWithoutFavoriteCompaniesInput>
    connectOrCreate?: UserCreateOrConnectWithoutFavoriteCompaniesInput
    upsert?: UserUpsertWithoutFavoriteCompaniesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutFavoriteCompaniesInput, UserUpdateWithoutFavoriteCompaniesInput>, UserUncheckedUpdateWithoutFavoriteCompaniesInput>
  }

  export type CompanyUpdateOneRequiredWithoutFavoriteByNestedInput = {
    create?: XOR<CompanyCreateWithoutFavoriteByInput, CompanyUncheckedCreateWithoutFavoriteByInput>
    connectOrCreate?: CompanyCreateOrConnectWithoutFavoriteByInput
    upsert?: CompanyUpsertWithoutFavoriteByInput
    connect?: CompanyWhereUniqueInput
    update?: XOR<XOR<CompanyUpdateToOneWithWhereWithoutFavoriteByInput, CompanyUpdateWithoutFavoriteByInput>, CompanyUncheckedUpdateWithoutFavoriteByInput>
  }

  export type UserCreateNestedOneWithoutContributionsInput = {
    create?: XOR<UserCreateWithoutContributionsInput, UserUncheckedCreateWithoutContributionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutContributionsInput
    connect?: UserWhereUniqueInput
  }

  export type CompanyCreateNestedOneWithoutContributionsInput = {
    create?: XOR<CompanyCreateWithoutContributionsInput, CompanyUncheckedCreateWithoutContributionsInput>
    connectOrCreate?: CompanyCreateOrConnectWithoutContributionsInput
    connect?: CompanyWhereUniqueInput
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type UserUpdateOneRequiredWithoutContributionsNestedInput = {
    create?: XOR<UserCreateWithoutContributionsInput, UserUncheckedCreateWithoutContributionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutContributionsInput
    upsert?: UserUpsertWithoutContributionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutContributionsInput, UserUpdateWithoutContributionsInput>, UserUncheckedUpdateWithoutContributionsInput>
  }

  export type CompanyUpdateOneRequiredWithoutContributionsNestedInput = {
    create?: XOR<CompanyCreateWithoutContributionsInput, CompanyUncheckedCreateWithoutContributionsInput>
    connectOrCreate?: CompanyCreateOrConnectWithoutContributionsInput
    upsert?: CompanyUpsertWithoutContributionsInput
    connect?: CompanyWhereUniqueInput
    update?: XOR<XOR<CompanyUpdateToOneWithWhereWithoutContributionsInput, CompanyUpdateWithoutContributionsInput>, CompanyUncheckedUpdateWithoutContributionsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type FavoriteQuestionCreateWithoutUserInput = {
    question: InterviewQuestionCreateNestedOneWithoutFavoritedByInput
  }

  export type FavoriteQuestionUncheckedCreateWithoutUserInput = {
    id?: number
    questionId: number
  }

  export type FavoriteQuestionCreateOrConnectWithoutUserInput = {
    where: FavoriteQuestionWhereUniqueInput
    create: XOR<FavoriteQuestionCreateWithoutUserInput, FavoriteQuestionUncheckedCreateWithoutUserInput>
  }

  export type FavoriteQuestionCreateManyUserInputEnvelope = {
    data: FavoriteQuestionCreateManyUserInput | FavoriteQuestionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type FavoriteCompanyCreateWithoutUserInput = {
    company: CompanyCreateNestedOneWithoutFavoriteByInput
  }

  export type FavoriteCompanyUncheckedCreateWithoutUserInput = {
    id?: number
    companyId: number
  }

  export type FavoriteCompanyCreateOrConnectWithoutUserInput = {
    where: FavoriteCompanyWhereUniqueInput
    create: XOR<FavoriteCompanyCreateWithoutUserInput, FavoriteCompanyUncheckedCreateWithoutUserInput>
  }

  export type FavoriteCompanyCreateManyUserInputEnvelope = {
    data: FavoriteCompanyCreateManyUserInput | FavoriteCompanyCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type UserContributedQuestionCreateWithoutUserInput = {
    questionText: string
    questionType?: string
    difficulty?: string
    role?: string | null
    interviewDate?: string | null
    experienceNotes?: string | null
    isApproved?: boolean
    createdAt?: Date | string
    company: CompanyCreateNestedOneWithoutContributionsInput
  }

  export type UserContributedQuestionUncheckedCreateWithoutUserInput = {
    id?: number
    companyId: number
    questionText: string
    questionType?: string
    difficulty?: string
    role?: string | null
    interviewDate?: string | null
    experienceNotes?: string | null
    isApproved?: boolean
    createdAt?: Date | string
  }

  export type UserContributedQuestionCreateOrConnectWithoutUserInput = {
    where: UserContributedQuestionWhereUniqueInput
    create: XOR<UserContributedQuestionCreateWithoutUserInput, UserContributedQuestionUncheckedCreateWithoutUserInput>
  }

  export type UserContributedQuestionCreateManyUserInputEnvelope = {
    data: UserContributedQuestionCreateManyUserInput | UserContributedQuestionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type FavoriteQuestionUpsertWithWhereUniqueWithoutUserInput = {
    where: FavoriteQuestionWhereUniqueInput
    update: XOR<FavoriteQuestionUpdateWithoutUserInput, FavoriteQuestionUncheckedUpdateWithoutUserInput>
    create: XOR<FavoriteQuestionCreateWithoutUserInput, FavoriteQuestionUncheckedCreateWithoutUserInput>
  }

  export type FavoriteQuestionUpdateWithWhereUniqueWithoutUserInput = {
    where: FavoriteQuestionWhereUniqueInput
    data: XOR<FavoriteQuestionUpdateWithoutUserInput, FavoriteQuestionUncheckedUpdateWithoutUserInput>
  }

  export type FavoriteQuestionUpdateManyWithWhereWithoutUserInput = {
    where: FavoriteQuestionScalarWhereInput
    data: XOR<FavoriteQuestionUpdateManyMutationInput, FavoriteQuestionUncheckedUpdateManyWithoutUserInput>
  }

  export type FavoriteQuestionScalarWhereInput = {
    AND?: FavoriteQuestionScalarWhereInput | FavoriteQuestionScalarWhereInput[]
    OR?: FavoriteQuestionScalarWhereInput[]
    NOT?: FavoriteQuestionScalarWhereInput | FavoriteQuestionScalarWhereInput[]
    id?: IntFilter<"FavoriteQuestion"> | number
    userId?: IntFilter<"FavoriteQuestion"> | number
    questionId?: IntFilter<"FavoriteQuestion"> | number
  }

  export type FavoriteCompanyUpsertWithWhereUniqueWithoutUserInput = {
    where: FavoriteCompanyWhereUniqueInput
    update: XOR<FavoriteCompanyUpdateWithoutUserInput, FavoriteCompanyUncheckedUpdateWithoutUserInput>
    create: XOR<FavoriteCompanyCreateWithoutUserInput, FavoriteCompanyUncheckedCreateWithoutUserInput>
  }

  export type FavoriteCompanyUpdateWithWhereUniqueWithoutUserInput = {
    where: FavoriteCompanyWhereUniqueInput
    data: XOR<FavoriteCompanyUpdateWithoutUserInput, FavoriteCompanyUncheckedUpdateWithoutUserInput>
  }

  export type FavoriteCompanyUpdateManyWithWhereWithoutUserInput = {
    where: FavoriteCompanyScalarWhereInput
    data: XOR<FavoriteCompanyUpdateManyMutationInput, FavoriteCompanyUncheckedUpdateManyWithoutUserInput>
  }

  export type FavoriteCompanyScalarWhereInput = {
    AND?: FavoriteCompanyScalarWhereInput | FavoriteCompanyScalarWhereInput[]
    OR?: FavoriteCompanyScalarWhereInput[]
    NOT?: FavoriteCompanyScalarWhereInput | FavoriteCompanyScalarWhereInput[]
    id?: IntFilter<"FavoriteCompany"> | number
    userId?: IntFilter<"FavoriteCompany"> | number
    companyId?: IntFilter<"FavoriteCompany"> | number
  }

  export type UserContributedQuestionUpsertWithWhereUniqueWithoutUserInput = {
    where: UserContributedQuestionWhereUniqueInput
    update: XOR<UserContributedQuestionUpdateWithoutUserInput, UserContributedQuestionUncheckedUpdateWithoutUserInput>
    create: XOR<UserContributedQuestionCreateWithoutUserInput, UserContributedQuestionUncheckedCreateWithoutUserInput>
  }

  export type UserContributedQuestionUpdateWithWhereUniqueWithoutUserInput = {
    where: UserContributedQuestionWhereUniqueInput
    data: XOR<UserContributedQuestionUpdateWithoutUserInput, UserContributedQuestionUncheckedUpdateWithoutUserInput>
  }

  export type UserContributedQuestionUpdateManyWithWhereWithoutUserInput = {
    where: UserContributedQuestionScalarWhereInput
    data: XOR<UserContributedQuestionUpdateManyMutationInput, UserContributedQuestionUncheckedUpdateManyWithoutUserInput>
  }

  export type UserContributedQuestionScalarWhereInput = {
    AND?: UserContributedQuestionScalarWhereInput | UserContributedQuestionScalarWhereInput[]
    OR?: UserContributedQuestionScalarWhereInput[]
    NOT?: UserContributedQuestionScalarWhereInput | UserContributedQuestionScalarWhereInput[]
    id?: IntFilter<"UserContributedQuestion"> | number
    userId?: IntFilter<"UserContributedQuestion"> | number
    companyId?: IntFilter<"UserContributedQuestion"> | number
    questionText?: StringFilter<"UserContributedQuestion"> | string
    questionType?: StringFilter<"UserContributedQuestion"> | string
    difficulty?: StringFilter<"UserContributedQuestion"> | string
    role?: StringNullableFilter<"UserContributedQuestion"> | string | null
    interviewDate?: StringNullableFilter<"UserContributedQuestion"> | string | null
    experienceNotes?: StringNullableFilter<"UserContributedQuestion"> | string | null
    isApproved?: BoolFilter<"UserContributedQuestion"> | boolean
    createdAt?: DateTimeFilter<"UserContributedQuestion"> | Date | string
  }

  export type InterviewQuestionCreateWithoutCompanyInput = {
    questionText: string
    questionType?: string
    difficulty?: string
    role?: string | null
    interviewDate?: string | null
    favoritedBy?: FavoriteQuestionCreateNestedManyWithoutQuestionInput
  }

  export type InterviewQuestionUncheckedCreateWithoutCompanyInput = {
    id?: number
    questionText: string
    questionType?: string
    difficulty?: string
    role?: string | null
    interviewDate?: string | null
    favoritedBy?: FavoriteQuestionUncheckedCreateNestedManyWithoutQuestionInput
  }

  export type InterviewQuestionCreateOrConnectWithoutCompanyInput = {
    where: InterviewQuestionWhereUniqueInput
    create: XOR<InterviewQuestionCreateWithoutCompanyInput, InterviewQuestionUncheckedCreateWithoutCompanyInput>
  }

  export type InterviewQuestionCreateManyCompanyInputEnvelope = {
    data: InterviewQuestionCreateManyCompanyInput | InterviewQuestionCreateManyCompanyInput[]
    skipDuplicates?: boolean
  }

  export type FavoriteCompanyCreateWithoutCompanyInput = {
    user: UserCreateNestedOneWithoutFavoriteCompaniesInput
  }

  export type FavoriteCompanyUncheckedCreateWithoutCompanyInput = {
    id?: number
    userId: number
  }

  export type FavoriteCompanyCreateOrConnectWithoutCompanyInput = {
    where: FavoriteCompanyWhereUniqueInput
    create: XOR<FavoriteCompanyCreateWithoutCompanyInput, FavoriteCompanyUncheckedCreateWithoutCompanyInput>
  }

  export type FavoriteCompanyCreateManyCompanyInputEnvelope = {
    data: FavoriteCompanyCreateManyCompanyInput | FavoriteCompanyCreateManyCompanyInput[]
    skipDuplicates?: boolean
  }

  export type UserContributedQuestionCreateWithoutCompanyInput = {
    questionText: string
    questionType?: string
    difficulty?: string
    role?: string | null
    interviewDate?: string | null
    experienceNotes?: string | null
    isApproved?: boolean
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutContributionsInput
  }

  export type UserContributedQuestionUncheckedCreateWithoutCompanyInput = {
    id?: number
    userId: number
    questionText: string
    questionType?: string
    difficulty?: string
    role?: string | null
    interviewDate?: string | null
    experienceNotes?: string | null
    isApproved?: boolean
    createdAt?: Date | string
  }

  export type UserContributedQuestionCreateOrConnectWithoutCompanyInput = {
    where: UserContributedQuestionWhereUniqueInput
    create: XOR<UserContributedQuestionCreateWithoutCompanyInput, UserContributedQuestionUncheckedCreateWithoutCompanyInput>
  }

  export type UserContributedQuestionCreateManyCompanyInputEnvelope = {
    data: UserContributedQuestionCreateManyCompanyInput | UserContributedQuestionCreateManyCompanyInput[]
    skipDuplicates?: boolean
  }

  export type InterviewQuestionUpsertWithWhereUniqueWithoutCompanyInput = {
    where: InterviewQuestionWhereUniqueInput
    update: XOR<InterviewQuestionUpdateWithoutCompanyInput, InterviewQuestionUncheckedUpdateWithoutCompanyInput>
    create: XOR<InterviewQuestionCreateWithoutCompanyInput, InterviewQuestionUncheckedCreateWithoutCompanyInput>
  }

  export type InterviewQuestionUpdateWithWhereUniqueWithoutCompanyInput = {
    where: InterviewQuestionWhereUniqueInput
    data: XOR<InterviewQuestionUpdateWithoutCompanyInput, InterviewQuestionUncheckedUpdateWithoutCompanyInput>
  }

  export type InterviewQuestionUpdateManyWithWhereWithoutCompanyInput = {
    where: InterviewQuestionScalarWhereInput
    data: XOR<InterviewQuestionUpdateManyMutationInput, InterviewQuestionUncheckedUpdateManyWithoutCompanyInput>
  }

  export type InterviewQuestionScalarWhereInput = {
    AND?: InterviewQuestionScalarWhereInput | InterviewQuestionScalarWhereInput[]
    OR?: InterviewQuestionScalarWhereInput[]
    NOT?: InterviewQuestionScalarWhereInput | InterviewQuestionScalarWhereInput[]
    id?: IntFilter<"InterviewQuestion"> | number
    companyId?: IntFilter<"InterviewQuestion"> | number
    questionText?: StringFilter<"InterviewQuestion"> | string
    questionType?: StringFilter<"InterviewQuestion"> | string
    difficulty?: StringFilter<"InterviewQuestion"> | string
    role?: StringNullableFilter<"InterviewQuestion"> | string | null
    interviewDate?: StringNullableFilter<"InterviewQuestion"> | string | null
  }

  export type FavoriteCompanyUpsertWithWhereUniqueWithoutCompanyInput = {
    where: FavoriteCompanyWhereUniqueInput
    update: XOR<FavoriteCompanyUpdateWithoutCompanyInput, FavoriteCompanyUncheckedUpdateWithoutCompanyInput>
    create: XOR<FavoriteCompanyCreateWithoutCompanyInput, FavoriteCompanyUncheckedCreateWithoutCompanyInput>
  }

  export type FavoriteCompanyUpdateWithWhereUniqueWithoutCompanyInput = {
    where: FavoriteCompanyWhereUniqueInput
    data: XOR<FavoriteCompanyUpdateWithoutCompanyInput, FavoriteCompanyUncheckedUpdateWithoutCompanyInput>
  }

  export type FavoriteCompanyUpdateManyWithWhereWithoutCompanyInput = {
    where: FavoriteCompanyScalarWhereInput
    data: XOR<FavoriteCompanyUpdateManyMutationInput, FavoriteCompanyUncheckedUpdateManyWithoutCompanyInput>
  }

  export type UserContributedQuestionUpsertWithWhereUniqueWithoutCompanyInput = {
    where: UserContributedQuestionWhereUniqueInput
    update: XOR<UserContributedQuestionUpdateWithoutCompanyInput, UserContributedQuestionUncheckedUpdateWithoutCompanyInput>
    create: XOR<UserContributedQuestionCreateWithoutCompanyInput, UserContributedQuestionUncheckedCreateWithoutCompanyInput>
  }

  export type UserContributedQuestionUpdateWithWhereUniqueWithoutCompanyInput = {
    where: UserContributedQuestionWhereUniqueInput
    data: XOR<UserContributedQuestionUpdateWithoutCompanyInput, UserContributedQuestionUncheckedUpdateWithoutCompanyInput>
  }

  export type UserContributedQuestionUpdateManyWithWhereWithoutCompanyInput = {
    where: UserContributedQuestionScalarWhereInput
    data: XOR<UserContributedQuestionUpdateManyMutationInput, UserContributedQuestionUncheckedUpdateManyWithoutCompanyInput>
  }

  export type CompanyCreateWithoutQuestionsInput = {
    name: string
    slug: string
    description?: string | null
    location?: string | null
    industry?: string | null
    favoriteBy?: FavoriteCompanyCreateNestedManyWithoutCompanyInput
    contributions?: UserContributedQuestionCreateNestedManyWithoutCompanyInput
  }

  export type CompanyUncheckedCreateWithoutQuestionsInput = {
    id?: number
    name: string
    slug: string
    description?: string | null
    location?: string | null
    industry?: string | null
    favoriteBy?: FavoriteCompanyUncheckedCreateNestedManyWithoutCompanyInput
    contributions?: UserContributedQuestionUncheckedCreateNestedManyWithoutCompanyInput
  }

  export type CompanyCreateOrConnectWithoutQuestionsInput = {
    where: CompanyWhereUniqueInput
    create: XOR<CompanyCreateWithoutQuestionsInput, CompanyUncheckedCreateWithoutQuestionsInput>
  }

  export type FavoriteQuestionCreateWithoutQuestionInput = {
    user: UserCreateNestedOneWithoutFavoriteQuestionsInput
  }

  export type FavoriteQuestionUncheckedCreateWithoutQuestionInput = {
    id?: number
    userId: number
  }

  export type FavoriteQuestionCreateOrConnectWithoutQuestionInput = {
    where: FavoriteQuestionWhereUniqueInput
    create: XOR<FavoriteQuestionCreateWithoutQuestionInput, FavoriteQuestionUncheckedCreateWithoutQuestionInput>
  }

  export type FavoriteQuestionCreateManyQuestionInputEnvelope = {
    data: FavoriteQuestionCreateManyQuestionInput | FavoriteQuestionCreateManyQuestionInput[]
    skipDuplicates?: boolean
  }

  export type CompanyUpsertWithoutQuestionsInput = {
    update: XOR<CompanyUpdateWithoutQuestionsInput, CompanyUncheckedUpdateWithoutQuestionsInput>
    create: XOR<CompanyCreateWithoutQuestionsInput, CompanyUncheckedCreateWithoutQuestionsInput>
    where?: CompanyWhereInput
  }

  export type CompanyUpdateToOneWithWhereWithoutQuestionsInput = {
    where?: CompanyWhereInput
    data: XOR<CompanyUpdateWithoutQuestionsInput, CompanyUncheckedUpdateWithoutQuestionsInput>
  }

  export type CompanyUpdateWithoutQuestionsInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    industry?: NullableStringFieldUpdateOperationsInput | string | null
    favoriteBy?: FavoriteCompanyUpdateManyWithoutCompanyNestedInput
    contributions?: UserContributedQuestionUpdateManyWithoutCompanyNestedInput
  }

  export type CompanyUncheckedUpdateWithoutQuestionsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    industry?: NullableStringFieldUpdateOperationsInput | string | null
    favoriteBy?: FavoriteCompanyUncheckedUpdateManyWithoutCompanyNestedInput
    contributions?: UserContributedQuestionUncheckedUpdateManyWithoutCompanyNestedInput
  }

  export type FavoriteQuestionUpsertWithWhereUniqueWithoutQuestionInput = {
    where: FavoriteQuestionWhereUniqueInput
    update: XOR<FavoriteQuestionUpdateWithoutQuestionInput, FavoriteQuestionUncheckedUpdateWithoutQuestionInput>
    create: XOR<FavoriteQuestionCreateWithoutQuestionInput, FavoriteQuestionUncheckedCreateWithoutQuestionInput>
  }

  export type FavoriteQuestionUpdateWithWhereUniqueWithoutQuestionInput = {
    where: FavoriteQuestionWhereUniqueInput
    data: XOR<FavoriteQuestionUpdateWithoutQuestionInput, FavoriteQuestionUncheckedUpdateWithoutQuestionInput>
  }

  export type FavoriteQuestionUpdateManyWithWhereWithoutQuestionInput = {
    where: FavoriteQuestionScalarWhereInput
    data: XOR<FavoriteQuestionUpdateManyMutationInput, FavoriteQuestionUncheckedUpdateManyWithoutQuestionInput>
  }

  export type UserCreateWithoutFavoriteQuestionsInput = {
    username: string
    email: string
    passwordHash?: string | null
    createdAt?: Date | string
    favoriteCompanies?: FavoriteCompanyCreateNestedManyWithoutUserInput
    contributions?: UserContributedQuestionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutFavoriteQuestionsInput = {
    id?: number
    username: string
    email: string
    passwordHash?: string | null
    createdAt?: Date | string
    favoriteCompanies?: FavoriteCompanyUncheckedCreateNestedManyWithoutUserInput
    contributions?: UserContributedQuestionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutFavoriteQuestionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutFavoriteQuestionsInput, UserUncheckedCreateWithoutFavoriteQuestionsInput>
  }

  export type InterviewQuestionCreateWithoutFavoritedByInput = {
    questionText: string
    questionType?: string
    difficulty?: string
    role?: string | null
    interviewDate?: string | null
    company: CompanyCreateNestedOneWithoutQuestionsInput
  }

  export type InterviewQuestionUncheckedCreateWithoutFavoritedByInput = {
    id?: number
    companyId: number
    questionText: string
    questionType?: string
    difficulty?: string
    role?: string | null
    interviewDate?: string | null
  }

  export type InterviewQuestionCreateOrConnectWithoutFavoritedByInput = {
    where: InterviewQuestionWhereUniqueInput
    create: XOR<InterviewQuestionCreateWithoutFavoritedByInput, InterviewQuestionUncheckedCreateWithoutFavoritedByInput>
  }

  export type UserUpsertWithoutFavoriteQuestionsInput = {
    update: XOR<UserUpdateWithoutFavoriteQuestionsInput, UserUncheckedUpdateWithoutFavoriteQuestionsInput>
    create: XOR<UserCreateWithoutFavoriteQuestionsInput, UserUncheckedCreateWithoutFavoriteQuestionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutFavoriteQuestionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutFavoriteQuestionsInput, UserUncheckedUpdateWithoutFavoriteQuestionsInput>
  }

  export type UserUpdateWithoutFavoriteQuestionsInput = {
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    favoriteCompanies?: FavoriteCompanyUpdateManyWithoutUserNestedInput
    contributions?: UserContributedQuestionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutFavoriteQuestionsInput = {
    id?: IntFieldUpdateOperationsInput | number
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    favoriteCompanies?: FavoriteCompanyUncheckedUpdateManyWithoutUserNestedInput
    contributions?: UserContributedQuestionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type InterviewQuestionUpsertWithoutFavoritedByInput = {
    update: XOR<InterviewQuestionUpdateWithoutFavoritedByInput, InterviewQuestionUncheckedUpdateWithoutFavoritedByInput>
    create: XOR<InterviewQuestionCreateWithoutFavoritedByInput, InterviewQuestionUncheckedCreateWithoutFavoritedByInput>
    where?: InterviewQuestionWhereInput
  }

  export type InterviewQuestionUpdateToOneWithWhereWithoutFavoritedByInput = {
    where?: InterviewQuestionWhereInput
    data: XOR<InterviewQuestionUpdateWithoutFavoritedByInput, InterviewQuestionUncheckedUpdateWithoutFavoritedByInput>
  }

  export type InterviewQuestionUpdateWithoutFavoritedByInput = {
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    company?: CompanyUpdateOneRequiredWithoutQuestionsNestedInput
  }

  export type InterviewQuestionUncheckedUpdateWithoutFavoritedByInput = {
    id?: IntFieldUpdateOperationsInput | number
    companyId?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type UserCreateWithoutFavoriteCompaniesInput = {
    username: string
    email: string
    passwordHash?: string | null
    createdAt?: Date | string
    favoriteQuestions?: FavoriteQuestionCreateNestedManyWithoutUserInput
    contributions?: UserContributedQuestionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutFavoriteCompaniesInput = {
    id?: number
    username: string
    email: string
    passwordHash?: string | null
    createdAt?: Date | string
    favoriteQuestions?: FavoriteQuestionUncheckedCreateNestedManyWithoutUserInput
    contributions?: UserContributedQuestionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutFavoriteCompaniesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutFavoriteCompaniesInput, UserUncheckedCreateWithoutFavoriteCompaniesInput>
  }

  export type CompanyCreateWithoutFavoriteByInput = {
    name: string
    slug: string
    description?: string | null
    location?: string | null
    industry?: string | null
    questions?: InterviewQuestionCreateNestedManyWithoutCompanyInput
    contributions?: UserContributedQuestionCreateNestedManyWithoutCompanyInput
  }

  export type CompanyUncheckedCreateWithoutFavoriteByInput = {
    id?: number
    name: string
    slug: string
    description?: string | null
    location?: string | null
    industry?: string | null
    questions?: InterviewQuestionUncheckedCreateNestedManyWithoutCompanyInput
    contributions?: UserContributedQuestionUncheckedCreateNestedManyWithoutCompanyInput
  }

  export type CompanyCreateOrConnectWithoutFavoriteByInput = {
    where: CompanyWhereUniqueInput
    create: XOR<CompanyCreateWithoutFavoriteByInput, CompanyUncheckedCreateWithoutFavoriteByInput>
  }

  export type UserUpsertWithoutFavoriteCompaniesInput = {
    update: XOR<UserUpdateWithoutFavoriteCompaniesInput, UserUncheckedUpdateWithoutFavoriteCompaniesInput>
    create: XOR<UserCreateWithoutFavoriteCompaniesInput, UserUncheckedCreateWithoutFavoriteCompaniesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutFavoriteCompaniesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutFavoriteCompaniesInput, UserUncheckedUpdateWithoutFavoriteCompaniesInput>
  }

  export type UserUpdateWithoutFavoriteCompaniesInput = {
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    favoriteQuestions?: FavoriteQuestionUpdateManyWithoutUserNestedInput
    contributions?: UserContributedQuestionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutFavoriteCompaniesInput = {
    id?: IntFieldUpdateOperationsInput | number
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    favoriteQuestions?: FavoriteQuestionUncheckedUpdateManyWithoutUserNestedInput
    contributions?: UserContributedQuestionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type CompanyUpsertWithoutFavoriteByInput = {
    update: XOR<CompanyUpdateWithoutFavoriteByInput, CompanyUncheckedUpdateWithoutFavoriteByInput>
    create: XOR<CompanyCreateWithoutFavoriteByInput, CompanyUncheckedCreateWithoutFavoriteByInput>
    where?: CompanyWhereInput
  }

  export type CompanyUpdateToOneWithWhereWithoutFavoriteByInput = {
    where?: CompanyWhereInput
    data: XOR<CompanyUpdateWithoutFavoriteByInput, CompanyUncheckedUpdateWithoutFavoriteByInput>
  }

  export type CompanyUpdateWithoutFavoriteByInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    industry?: NullableStringFieldUpdateOperationsInput | string | null
    questions?: InterviewQuestionUpdateManyWithoutCompanyNestedInput
    contributions?: UserContributedQuestionUpdateManyWithoutCompanyNestedInput
  }

  export type CompanyUncheckedUpdateWithoutFavoriteByInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    industry?: NullableStringFieldUpdateOperationsInput | string | null
    questions?: InterviewQuestionUncheckedUpdateManyWithoutCompanyNestedInput
    contributions?: UserContributedQuestionUncheckedUpdateManyWithoutCompanyNestedInput
  }

  export type UserCreateWithoutContributionsInput = {
    username: string
    email: string
    passwordHash?: string | null
    createdAt?: Date | string
    favoriteQuestions?: FavoriteQuestionCreateNestedManyWithoutUserInput
    favoriteCompanies?: FavoriteCompanyCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutContributionsInput = {
    id?: number
    username: string
    email: string
    passwordHash?: string | null
    createdAt?: Date | string
    favoriteQuestions?: FavoriteQuestionUncheckedCreateNestedManyWithoutUserInput
    favoriteCompanies?: FavoriteCompanyUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutContributionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutContributionsInput, UserUncheckedCreateWithoutContributionsInput>
  }

  export type CompanyCreateWithoutContributionsInput = {
    name: string
    slug: string
    description?: string | null
    location?: string | null
    industry?: string | null
    questions?: InterviewQuestionCreateNestedManyWithoutCompanyInput
    favoriteBy?: FavoriteCompanyCreateNestedManyWithoutCompanyInput
  }

  export type CompanyUncheckedCreateWithoutContributionsInput = {
    id?: number
    name: string
    slug: string
    description?: string | null
    location?: string | null
    industry?: string | null
    questions?: InterviewQuestionUncheckedCreateNestedManyWithoutCompanyInput
    favoriteBy?: FavoriteCompanyUncheckedCreateNestedManyWithoutCompanyInput
  }

  export type CompanyCreateOrConnectWithoutContributionsInput = {
    where: CompanyWhereUniqueInput
    create: XOR<CompanyCreateWithoutContributionsInput, CompanyUncheckedCreateWithoutContributionsInput>
  }

  export type UserUpsertWithoutContributionsInput = {
    update: XOR<UserUpdateWithoutContributionsInput, UserUncheckedUpdateWithoutContributionsInput>
    create: XOR<UserCreateWithoutContributionsInput, UserUncheckedCreateWithoutContributionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutContributionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutContributionsInput, UserUncheckedUpdateWithoutContributionsInput>
  }

  export type UserUpdateWithoutContributionsInput = {
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    favoriteQuestions?: FavoriteQuestionUpdateManyWithoutUserNestedInput
    favoriteCompanies?: FavoriteCompanyUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutContributionsInput = {
    id?: IntFieldUpdateOperationsInput | number
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    favoriteQuestions?: FavoriteQuestionUncheckedUpdateManyWithoutUserNestedInput
    favoriteCompanies?: FavoriteCompanyUncheckedUpdateManyWithoutUserNestedInput
  }

  export type CompanyUpsertWithoutContributionsInput = {
    update: XOR<CompanyUpdateWithoutContributionsInput, CompanyUncheckedUpdateWithoutContributionsInput>
    create: XOR<CompanyCreateWithoutContributionsInput, CompanyUncheckedCreateWithoutContributionsInput>
    where?: CompanyWhereInput
  }

  export type CompanyUpdateToOneWithWhereWithoutContributionsInput = {
    where?: CompanyWhereInput
    data: XOR<CompanyUpdateWithoutContributionsInput, CompanyUncheckedUpdateWithoutContributionsInput>
  }

  export type CompanyUpdateWithoutContributionsInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    industry?: NullableStringFieldUpdateOperationsInput | string | null
    questions?: InterviewQuestionUpdateManyWithoutCompanyNestedInput
    favoriteBy?: FavoriteCompanyUpdateManyWithoutCompanyNestedInput
  }

  export type CompanyUncheckedUpdateWithoutContributionsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    industry?: NullableStringFieldUpdateOperationsInput | string | null
    questions?: InterviewQuestionUncheckedUpdateManyWithoutCompanyNestedInput
    favoriteBy?: FavoriteCompanyUncheckedUpdateManyWithoutCompanyNestedInput
  }

  export type FavoriteQuestionCreateManyUserInput = {
    id?: number
    questionId: number
  }

  export type FavoriteCompanyCreateManyUserInput = {
    id?: number
    companyId: number
  }

  export type UserContributedQuestionCreateManyUserInput = {
    id?: number
    companyId: number
    questionText: string
    questionType?: string
    difficulty?: string
    role?: string | null
    interviewDate?: string | null
    experienceNotes?: string | null
    isApproved?: boolean
    createdAt?: Date | string
  }

  export type FavoriteQuestionUpdateWithoutUserInput = {
    question?: InterviewQuestionUpdateOneRequiredWithoutFavoritedByNestedInput
  }

  export type FavoriteQuestionUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    questionId?: IntFieldUpdateOperationsInput | number
  }

  export type FavoriteQuestionUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    questionId?: IntFieldUpdateOperationsInput | number
  }

  export type FavoriteCompanyUpdateWithoutUserInput = {
    company?: CompanyUpdateOneRequiredWithoutFavoriteByNestedInput
  }

  export type FavoriteCompanyUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    companyId?: IntFieldUpdateOperationsInput | number
  }

  export type FavoriteCompanyUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    companyId?: IntFieldUpdateOperationsInput | number
  }

  export type UserContributedQuestionUpdateWithoutUserInput = {
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    experienceNotes?: NullableStringFieldUpdateOperationsInput | string | null
    isApproved?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    company?: CompanyUpdateOneRequiredWithoutContributionsNestedInput
  }

  export type UserContributedQuestionUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    companyId?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    experienceNotes?: NullableStringFieldUpdateOperationsInput | string | null
    isApproved?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserContributedQuestionUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    companyId?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    experienceNotes?: NullableStringFieldUpdateOperationsInput | string | null
    isApproved?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewQuestionCreateManyCompanyInput = {
    id?: number
    questionText: string
    questionType?: string
    difficulty?: string
    role?: string | null
    interviewDate?: string | null
  }

  export type FavoriteCompanyCreateManyCompanyInput = {
    id?: number
    userId: number
  }

  export type UserContributedQuestionCreateManyCompanyInput = {
    id?: number
    userId: number
    questionText: string
    questionType?: string
    difficulty?: string
    role?: string | null
    interviewDate?: string | null
    experienceNotes?: string | null
    isApproved?: boolean
    createdAt?: Date | string
  }

  export type InterviewQuestionUpdateWithoutCompanyInput = {
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    favoritedBy?: FavoriteQuestionUpdateManyWithoutQuestionNestedInput
  }

  export type InterviewQuestionUncheckedUpdateWithoutCompanyInput = {
    id?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    favoritedBy?: FavoriteQuestionUncheckedUpdateManyWithoutQuestionNestedInput
  }

  export type InterviewQuestionUncheckedUpdateManyWithoutCompanyInput = {
    id?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FavoriteCompanyUpdateWithoutCompanyInput = {
    user?: UserUpdateOneRequiredWithoutFavoriteCompaniesNestedInput
  }

  export type FavoriteCompanyUncheckedUpdateWithoutCompanyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
  }

  export type FavoriteCompanyUncheckedUpdateManyWithoutCompanyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
  }

  export type UserContributedQuestionUpdateWithoutCompanyInput = {
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    experienceNotes?: NullableStringFieldUpdateOperationsInput | string | null
    isApproved?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutContributionsNestedInput
  }

  export type UserContributedQuestionUncheckedUpdateWithoutCompanyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    experienceNotes?: NullableStringFieldUpdateOperationsInput | string | null
    isApproved?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserContributedQuestionUncheckedUpdateManyWithoutCompanyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    questionType?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    interviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    experienceNotes?: NullableStringFieldUpdateOperationsInput | string | null
    isApproved?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FavoriteQuestionCreateManyQuestionInput = {
    id?: number
    userId: number
  }

  export type FavoriteQuestionUpdateWithoutQuestionInput = {
    user?: UserUpdateOneRequiredWithoutFavoriteQuestionsNestedInput
  }

  export type FavoriteQuestionUncheckedUpdateWithoutQuestionInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
  }

  export type FavoriteQuestionUncheckedUpdateManyWithoutQuestionInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}